import "server-only";
import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { enquiryConfig, isPreview } from "./config";
import { adminEmail, customerEmail } from "./emails";
import type { EmailStatus, SaveResult, Services } from "./process";

const timeoutMs = 8000;

const log: Services["log"] = (message, error) => {
  // Database errors can quote the row they rejected, so only the code is logged.
  const code = error instanceof Error ? error.message : "";
  console.error(`[enquiries] ${message}${code ? `: ${code}` : ""}`);
};

/** Connects the enquiry steps to Supabase, Turnstile and Resend. */
export function createServices(ip: string): Services {
  const config = enquiryConfig();

  const database = () => {
    if (!config.database) throw new Error("database_not_configured");
    return createClient(config.database.url, config.database.secretKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(timeoutMs) }),
      },
    });
  };

  return {
    preview: isPreview(),
    log,

    async verify(token) {
      if (!config.turnstileSecret) {
        if (process.env.NODE_ENV !== "production") return true;
        throw new Error("turnstile_not_configured");
      }
      if (!token || token.length > 2048) return false;
      const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: config.turnstileSecret, response: token, remoteip: ip || undefined }),
        signal: AbortSignal.timeout(timeoutMs),
      });
      const result = (await response.json()) as { success?: boolean };
      return result.success === true;
    },

    async save(record, submissionKey, reference) {
      const ipHash = createHmac("sha256", config.database?.secretKey ?? "")
        .update(`enquiry-ip:${ip}`)
        .digest("hex");
      const { data, error } = await database().rpc("submit_enquiry", {
        enquiry: record,
        submission_key: submissionKey,
        reference_code: reference,
        ip_hash: ipHash,
      });
      if (error?.code === "23505") return { status: "reference_taken" };
      if (error) throw new Error(`database_${error.code || "unreachable"}`);
      return data as SaveResult;
    },

    async sendEmails(record, reference) {
      const { email } = config;
      if (!email) return { admin: "skipped", customer: "skipped" };
      const resend = new Resend(email.resendKey);

      const send = async (
        kind: "admin" | "customer",
        to: string | null,
        replyTo?: string,
      ): Promise<EmailStatus> => {
        if (!to) return "skipped";
        const content = kind === "admin" ? adminEmail(record, reference) : customerEmail(reference);
        try {
          const { error } = await Promise.race([
            resend.emails.send(
              { from: email.from, to, replyTo, ...content },
              { idempotencyKey: `${kind}/${reference}` },
            ),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error("email_timeout")), timeoutMs),
            ),
          ]);
          if (!error) return "sent";
          log(`${kind} email failed for ${reference}`, new Error(error.name));
        } catch (error) {
          log(`${kind} email failed for ${reference}`, error);
        }
        return "failed";
      };

      const [admin, customer] = await Promise.all([
        send("admin", email.alertTo, record.email ?? undefined),
        send("customer", record.email),
      ]);
      return { admin, customer };
    },

    async recordEmails(reference, { admin, customer }) {
      const { error } = await database().rpc("record_enquiry_emails", {
        reference_code: reference,
        admin_status: admin,
        customer_status: customer,
      });
      if (error) throw new Error(`database_${error.code || "unreachable"}`);
    },
  };
}
