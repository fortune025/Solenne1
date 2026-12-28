"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { submitEnquiry } from "@/lib/enquiries/actions";
import type { SubmitResult } from "@/lib/enquiries/process";
import { enquirySchema, type EnquiryValues } from "@/lib/enquiries/schema";
import { SpamCheck } from "./spam-check";

export type FormSettings = { siteKey: string | null; preview: boolean };
export type Finished = Extract<SubmitResult, { status: "saved" | "preview" }>;

const problems = {
  unverified: "We couldn't complete the spam check. Please try again.",
  limited: "You've sent several enquiries in the last hour. Please wait a while, then try again.",
  failed: "We couldn't send your enquiry. Your answers are still here, so please try again.",
};

const createKey = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

/** Shared by the quote and contact forms: validation, spam check, sending and errors. */
export function useEnquiry(
  defaultValues: EnquiryValues,
  { siteKey, preview }: FormSettings,
  onFinished: (result: Finished) => void,
) {
  const form = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues,
    mode: "onTouched",
  });
  const token = useRef("");
  const onToken = useCallback((value: string) => {
    token.current = value;
  }, []);
  const [attempt, setAttempt] = useState(0);
  // Sending the same answers again reuses the key, so a retry can't save them twice.
  const submission = useRef({ key: "", content: "" });
  const checksSpam = Boolean(siteKey) && !preview;

  /** Returns the names of any fields the server rejected. */
  async function send(values: EnquiryValues): Promise<string[]> {
    const showProblem = (message: string) => form.setError("root.server", { message });
    if (checksSpam && !token.current) {
      showProblem("The spam check hasn't finished. Wait a moment, then try again.");
      return [];
    }
    const content = JSON.stringify(values);
    if (submission.current.content !== content) submission.current = { key: createKey(), content };

    let result: SubmitResult;
    try {
      result = await submitEnquiry({
        values,
        submissionKey: submission.current.key,
        token: token.current,
      });
    } catch {
      result = { status: "failed" };
    }
    if (result.status === "saved" || result.status === "preview") {
      onFinished(result);
      return [];
    }
    setAttempt((count) => count + 1);
    if (result.status === "invalid") {
      const names = Object.keys(result.errors);
      for (const name of names) {
        form.setError(name as FieldPath<EnquiryValues>, { message: result.errors[name] });
      }
      showProblem("Some answers need another look.");
      return names;
    }
    showProblem(problems[result.status]);
    return [];
  }

  const spamCheck =
    checksSpam && siteKey ? <SpamCheck key={attempt} siteKey={siteKey} onToken={onToken} /> : null;

  return { form, send, spamCheck };
}

/**
 * Next.js keeps pages alive after you leave them. Clearing the result then
 * means a returning visitor finds a new form, not an old confirmation.
 */
export function useFinished() {
  const [finished, setFinished] = useState<Finished | null>(null);
  useEffect(() => {
    if (finished) return () => setFinished(null);
  }, [finished]);
  return [finished, setFinished] as const;
}
