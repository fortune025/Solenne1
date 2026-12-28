import { randomInt } from "node:crypto";
import { enquirySchema, toRecord, type EnquiryRecord } from "./schema";

export type SubmitResult =
  | { status: "saved"; reference: string; emailed: boolean }
  | { status: "preview" }
  | { status: "invalid"; errors: Record<string, string> }
  | { status: "unverified" | "limited" | "failed" };

export type EmailStatus = "sent" | "failed" | "skipped";
export type EmailResult = { admin: EmailStatus; customer: EmailStatus };

export type SaveResult =
  | { status: "saved" | "duplicate"; reference: string }
  | { status: "rate_limited" }
  | { status: "reference_taken" };

export type Services = {
  preview: boolean;
  verify: (token: string) => Promise<boolean>;
  save: (record: EnquiryRecord, submissionKey: string, reference: string) => Promise<SaveResult>;
  sendEmails: (record: EnquiryRecord, reference: string) => Promise<EmailResult>;
  recordEmails: (reference: string, result: EmailResult) => Promise<void>;
  /** Messages hold references only, never customer details. */
  log: (message: string, error?: unknown) => void;
};

/** Letters and digits that are easy to confuse, such as O and 0, are left out. */
const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export const createReference = (prefix: string) =>
  `${prefix}-${Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join("")}`;

export async function processEnquiry(
  input: { values: unknown; submissionKey: unknown; token: unknown },
  services: Services,
  prefix: string,
): Promise<SubmitResult> {
  const parsed = enquirySchema.safeParse(input.values);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[issue.path.join(".")] ??= issue.message;
    return { status: "invalid", errors };
  }
  const { submissionKey, token } = input;
  if (typeof submissionKey !== "string" || !/^[0-9a-f]{32}$/.test(submissionKey)) {
    return { status: "failed" };
  }
  if (services.preview) return { status: "preview" };

  const record = toRecord(parsed.data);
  let saved: { status: "saved" | "duplicate"; reference: string } | null = null;
  try {
    if (!(await services.verify(typeof token === "string" ? token : ""))) {
      return { status: "unverified" };
    }
    for (let attempt = 0; attempt < 3 && !saved; attempt++) {
      const result = await services.save(record, submissionKey, createReference(prefix));
      if (result.status === "rate_limited") return { status: "limited" };
      if (result.status !== "reference_taken") saved = result;
    }
  } catch (error) {
    services.log("Enquiry could not be saved", error);
    return { status: "failed" };
  }
  if (!saved) {
    services.log("Enquiry could not be saved: no free reference");
    return { status: "failed" };
  }
  const { reference } = saved;
  // The first copy of this submission has already sent the emails.
  if (saved.status === "duplicate") return { status: "saved", reference, emailed: false };

  // The enquiry is safe from here on, so an email problem never becomes a customer error.
  let emails: EmailResult = { admin: "failed", customer: "failed" };
  try {
    emails = await services.sendEmails(record, reference);
  } catch (error) {
    services.log(`Emails failed for ${reference}`, error);
  }
  try {
    await services.recordEmails(reference, emails);
  } catch (error) {
    services.log(`Email status not recorded for ${reference}`, error);
  }
  return { status: "saved", reference, emailed: emails.customer === "sent" };
}
