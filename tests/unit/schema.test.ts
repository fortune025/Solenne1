import { describe, expect, it } from "vitest";
import { questions } from "@/lib/enquiries/questions";
import { emptyValues, enquirySchema, toRecord, type EnquiryValues } from "@/lib/enquiries/schema";

const valid = (changes: Partial<EnquiryValues> = {}): EnquiryValues => ({
  ...emptyValues("quote", "residential"),
  state: "Lagos",
  name: "Ada Test",
  email: "ada@example.com",
  consent: true,
  ...changes,
});
const problems = (values: unknown) => {
  const result = enquirySchema.safeParse(values);
  return result.success ? [] : result.error.issues.map((issue) => issue.path.join("."));
};

describe("required answers", () => {
  it("accepts an enquiry with no technical answers", () => {
    expect(problems(valid())).toEqual([]);
  });
  it.each([
    ["category", { category: "" }],
    ["state", { state: "" }],
    ["name", { name: "   " }],
    ["consent", { consent: false }],
    ["email", { email: "" }],
    ["email", { email: "ada@" }],
    ["phone", { preferredContact: "phone" }],
    ["phone", { phone: "12345" }],
    ["message", { category: "other" }],
    ["state", { state: "Atlantis" }],
    ["message", { message: "x".repeat(2001) }],
  ])("rejects a problem with %s", (field, changes) => {
    expect(problems(valid(changes))).toEqual([field]);
  });
  it("needs only the chosen contact method", () => {
    expect(problems(valid({ preferredContact: "whatsapp", email: "", phone: "0803 000 0000" }))).toEqual([]);
  });
  it("doesn't need a location for a contact message", () => {
    expect(problems({ ...valid({ source: "contact", category: "other", message: "Hi", state: "" }) })).toEqual([]);
  });
});

describe("project answers", () => {
  it("rejects answers that aren't on the list, or are the wrong kind", () => {
    expect(problems(valid({ details: { bedrooms: "900" } }))).toEqual(["details.bedrooms"]);
    expect(problems(valid({ details: { appliances: "fridge" } }))).toEqual(["details.appliances"]);
    expect(problems(valid({ details: { bedrooms: ["3"] } }))).toEqual(["details.bedrooms"]);
  });
  it("keeps only answers to the chosen category", () => {
    const record = toRecord(
      enquirySchema.parse(
        valid({
          customerType: "business",
          phone: "+234 803-000-0000",
          details: { bedrooms: "3", appliances: ["fridge"], industry: "retail", consumption: "" },
        }),
      ),
    );
    expect(record.project_details).toEqual({ bedrooms: "3", appliances: ["fridge"] });
    expect(record.customer_type).toBe("home");
    expect(record.phone).toBe("+2348030000000");
    expect(record.message).toBeNull();
  });
  it("never asks homes business questions, or the reverse", () => {
    const ids = (type: "residential" | "commercial") => questions[type].map(({ id }) => id);
    expect(ids("residential")).not.toContain("industry");
    expect(ids("commercial")).not.toContain("bedrooms");
  });
});
