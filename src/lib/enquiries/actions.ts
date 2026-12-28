"use server";

import { headers } from "next/headers";
import { site } from "@/config/site";
import { processEnquiry, type SubmitResult } from "./process";
import { createServices } from "./services";

/** Reachable by anyone, so every value is treated as untrusted. */
export async function submitEnquiry(input: {
  values: unknown;
  submissionKey: unknown;
  token: unknown;
}): Promise<SubmitResult> {
  const list = await headers();
  // The hosting platform sets these, so visitors can't choose their own.
  const ip = list.get("x-real-ip") ?? list.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  return processEnquiry(
    { values: input?.values, submissionKey: input?.submissionKey, token: input?.token },
    createServices(ip),
    site.referencePrefix,
  );
}
