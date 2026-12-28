import { describe, expect, it, vi } from "vitest";
import { adminEmail, customerEmail } from "@/lib/enquiries/emails";
import { createReference, processEnquiry, type Services } from "@/lib/enquiries/process";
import { emptyValues, toRecord } from "@/lib/enquiries/schema";

const values = {
  ...emptyValues("quote", "maintenance"),
  state: "Oyo",
  name: "Ada <b>Test</b>",
  email: "ada@example.com",
  message: "Buy now at http://spam.example",
  consent: true,
};
const input = { values, submissionKey: "a".repeat(32), token: "token" };

const services = (changes: Partial<Services> = {}) => ({
  preview: false,
  verify: vi.fn(async () => true),
  save: vi.fn<Services["save"]>(async (_record, _key, reference) => ({ status: "saved", reference })),
  sendEmails: vi.fn<Services["sendEmails"]>(async () => ({ admin: "sent", customer: "sent" })),
  recordEmails: vi.fn<Services["recordEmails"]>(async () => {}),
  log: vi.fn(),
  ...changes,
});

describe("processEnquiry", () => {
  it("saves, emails and returns a reference", async () => {
    const all = services();
    const result = await processEnquiry(input, all, "SOL");
    expect(result).toMatchObject({ status: "saved", emailed: true });
    expect(all.recordEmails).toHaveBeenCalledWith(expect.stringMatching(/^SOL-/), { admin: "sent", customer: "sent" });
  });

  it("still succeeds when email fails, and records the failure", async () => {
    const all = services({ sendEmails: vi.fn(async () => { throw new Error("down"); }) });
    expect(await processEnquiry(input, all, "SOL")).toMatchObject({ status: "saved", emailed: false });
    expect(all.recordEmails).toHaveBeenCalledWith(expect.any(String), { admin: "failed", customer: "failed" });
  });

  it("reports an error, and sends nothing, when saving fails", async () => {
    const all = services({ save: vi.fn(async () => { throw new Error("down"); }) });
    expect(await processEnquiry(input, all, "SOL")).toEqual({ status: "failed" });
    expect(all.sendEmails).not.toHaveBeenCalled();
  });

  it("doesn't email twice for a repeated submission", async () => {
    const all = services({ save: vi.fn(async () => ({ status: "duplicate" as const, reference: "SOL-FIRST2" })) });
    expect(await processEnquiry(input, all, "SOL")).toMatchObject({ status: "saved", reference: "SOL-FIRST2" });
    expect(all.sendEmails).not.toHaveBeenCalled();
  });

  it("tries another reference when one is taken", async () => {
    const all = services();
    vi.mocked(all.save).mockResolvedValueOnce({ status: "reference_taken" });
    expect(await processEnquiry(input, all, "SOL")).toMatchObject({ status: "saved" });
    expect(all.save).toHaveBeenCalledTimes(2);
  });

  it("stops at the spam check and the rate limit", async () => {
    const spam = services({ verify: vi.fn(async () => false) });
    expect(await processEnquiry(input, spam, "SOL")).toEqual({ status: "unverified" });
    expect(spam.save).not.toHaveBeenCalled();
    const busy = services({ save: vi.fn(async () => ({ status: "rate_limited" as const })) });
    expect(await processEnquiry(input, busy, "SOL")).toEqual({ status: "limited" });
  });

  it("rejects malformed requests without saving", async () => {
    const all = services();
    for (const bad of [null, "text", {}, { ...values, details: null }]) {
      expect(await processEnquiry({ ...input, values: bad }, all, "SOL")).toMatchObject({ status: "invalid" });
    }
    expect(await processEnquiry({ ...input, submissionKey: "x" }, all, "SOL")).toEqual({ status: "failed" });
    expect(all.save).not.toHaveBeenCalled();
  });

  it("saves and sends nothing in preview", async () => {
    const all = services({ preview: true });
    expect(await processEnquiry(input, all, "SOL")).toEqual({ status: "preview" });
    expect(all.verify).not.toHaveBeenCalled();
    expect(all.save).not.toHaveBeenCalled();
  });

  it("keeps customer details out of the log", async () => {
    const all = services({ save: vi.fn(async () => { throw new Error("database_500"); }) });
    await processEnquiry(input, all, "SOL");
    expect(JSON.stringify(vi.mocked(all.log).mock.calls)).not.toMatch(/ada/i);
  });
});

describe("emails and references", () => {
  it("escapes customer text in the alert", () => {
    const { html, text } = adminEmail(toRecord(values), "SOL-ABC234");
    expect(html).not.toContain("<b>Test</b>");
    expect(text).toContain("Ada <b>Test</b>");
  });
  it("never repeats customer text in the confirmation", () => {
    const email = JSON.stringify(customerEmail("SOL-ABC234"));
    expect(email).toContain("SOL-ABC234");
    expect(email).not.toMatch(/spam|Ada/);
  });
  it("creates readable references", () => {
    const codes = Array.from({ length: 500 }, () => createReference("SOL"));
    expect(codes.every((code) => /^SOL-[2-9A-HJKMNP-Z]{6}$/.test(code))).toBe(true);
    // Two can match by chance, and processEnquiry then tries another.
    expect(new Set(codes).size).toBeGreaterThan(490);
  });
});
