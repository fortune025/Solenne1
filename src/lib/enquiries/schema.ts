import { z } from "zod";
import type { EnquiryType } from "@/lib/content/types";
import {
  asksCustomerType,
  categories,
  contactMethods,
  customerTypes,
  isCategory,
  questions,
  states,
  timelines,
  type Option,
} from "./questions";

const text = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max.toLocaleString("en")} characters.`);
const optionalChoice = (list: Option[]) =>
  z.string().refine((value) => value === "" || list.some((option) => option.value === value), "Choose one of the options.");

/** One flat shape for both forms. The browser and the server run the same rules. */
export const enquirySchema = z
  .object({
    source: z.enum(["quote", "contact"]),
    category: z
      .string()
      .refine((value) => categories.some((category) => category.value === value), "Choose what you need help with."),
    customerType: optionalChoice(customerTypes),
    details: z.record(
      z.string().max(40),
      z.union([z.string().max(40), z.array(z.string().max(40)).max(20)]),
    ),
    state: z
      .string()
      .refine((value) => value === "" || states.includes(value), "Choose a state from the list."),
    city: text(80),
    timeline: optionalChoice(timelines),
    message: text(2000),
    name: text(120).min(1, "Enter your name."),
    company: text(120),
    preferredContact: z
      .string()
      .refine((value) => contactMethods.some((method) => method.value === value), "Choose how we should contact you."),
    email: text(254),
    phone: text(30),
    consent: z.boolean().refine((value) => value, "We need your consent before you can send this."),
  })
  .superRefine((values, context) => {
    const fail = (path: PropertyKey[], message: string) =>
      context.addIssue({ code: "custom", path, message });

    if (values.source === "quote" && !values.state) fail(["state"], "Choose the state the property is in.");
    if (values.category === "other" && !values.message) fail(["message"], "Tell us how we can help.");

    const wantsEmail = values.preferredContact === "email";
    if (!values.email && wantsEmail) fail(["email"], "Enter an email address so we can reply.");
    if (values.email && !z.email().safeParse(values.email).success) {
      fail(["email"], "Enter an email address like name@example.com.");
    }
    if (!values.phone && !wantsEmail) fail(["phone"], "Enter a phone number so we can reach you.");
    if (values.phone && !/^\+?\d{10,15}$/.test(plainPhone(values.phone))) {
      fail(["phone"], "Enter a full phone number, such as 0803 000 0000.");
    }

    if (!isCategory(values.category)) return;
    for (const question of questions[values.category]) {
      const answer = values.details[question.id];
      if (answer === undefined || answer === "") continue;
      const multiple = question.kind === "checkboxes";
      const chosen = Array.isArray(answer) ? answer : [answer];
      const known = chosen.every((value) => question.options.some((option) => option.value === value));
      if (Array.isArray(answer) !== multiple || !known) {
        fail(["details", question.id], "Choose from the options shown.");
      }
    }
  });

export type EnquiryValues = z.input<typeof enquirySchema>;

const plainPhone = (value: string) => value.replace(/[\s().-]/g, "");

/** What gets stored. Empty answers become null, and answers to other categories are dropped. */
export function toRecord(values: EnquiryValues) {
  const category = values.category as EnquiryType;
  const details = questions[category].flatMap(({ id }) => {
    const answer = values.details[id];
    return answer?.length ? [[id, answer] as const] : [];
  });
  return {
    source: values.source,
    category,
    customer_type: asksCustomerType(category)
      ? values.customerType || null
      : category === "residential"
        ? "home"
        : "business",
    full_name: values.name,
    company_name: values.company || null,
    email: values.email || null,
    phone: values.phone ? plainPhone(values.phone) : null,
    preferred_contact_method: values.preferredContact,
    state: values.state || null,
    city: values.city || null,
    timeline: values.timeline || null,
    message: values.message || null,
    project_details: Object.fromEntries(details) as Record<string, string | string[]>,
  };
}

export type EnquiryRecord = ReturnType<typeof toRecord>;

export function emptyValues(source: EnquiryValues["source"], category: EnquiryType | "" = ""): EnquiryValues {
  const details: EnquiryValues["details"] = {};
  for (const question of Object.values(questions).flat()) {
    details[question.id] = question.kind === "checkboxes" ? [] : "";
  }
  return {
    source,
    category,
    customerType: "",
    details,
    state: "",
    city: "",
    timeline: "",
    message: "",
    name: "",
    company: "",
    preferredContact: "email",
    email: "",
    phone: "",
    consent: false,
  };
}
