import { site } from "@/config/site";
import {
  categories,
  contactMethods,
  customerTypes,
  labelFor,
  messageLabels,
  questions,
  timelines,
} from "./questions";
import type { EnquiryRecord } from "./schema";

type Email = { subject: string; text: string; html: string };

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

const page = (body: string) =>
  `<!doctype html><html lang="en"><body style="margin:0;background:#fafaf7;color:#0e1114;font:16px/1.6 Arial,sans-serif"><div style="max-width:560px;margin:0 auto;padding:32px 20px">${body}</div></body></html>`;

/** Every answer with its question, in the order the form asks them. */
export function describe(record: EnquiryRecord): [string, string][] {
  const rows: [string, string | null][] = [
    ["Enquiry", categories.find(({ value }) => value === record.category)?.label ?? record.category],
    ["Name", record.full_name],
    ["Company", record.company_name],
    ["Contact by", labelFor(contactMethods, record.preferred_contact_method)],
    ["Email", record.email],
    ["Phone", record.phone],
    ["Location", [record.city, record.state].filter(Boolean).join(", ")],
    ["For", record.customer_type && labelFor(customerTypes, record.customer_type)],
    ...questions[record.category].map((question): [string, string | null] => {
      const answer = record.project_details[question.id];
      return [
        question.label,
        answer ? [answer].flat().map((value) => labelFor(question.options, value)).join(", ") : null,
      ];
    }),
    ["Hopes to start", record.timeline && labelFor(timelines, record.timeline)],
    [messageLabels[record.category], record.message],
  ];
  return rows.filter((row): row is [string, string] => Boolean(row[1]));
}

export function adminEmail(record: EnquiryRecord, reference: string): Email {
  const rows = describe(record);
  return {
    subject: `New enquiry ${reference}: ${rows[0][1]}`,
    text: [`New enquiry ${reference}`, ...rows.map(([label, value]) => `${label}\n${value}`)].join("\n\n"),
    html: page(
      `<h1 style="font-size:22px;font-weight:400">New enquiry ${reference}</h1>${rows
        .map(
          ([label, value]) =>
            `<p style="margin:0;padding:12px 0;border-top:1px solid #d3cec3"><span style="color:#5f5c55">${escapeHtml(label)}</span><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`,
        )
        .join("")}`,
    ),
  };
}

/**
 * Repeats nothing the sender typed, so the form can't be used to send
 * someone else's message to a stranger's inbox.
 */
export function customerEmail(reference: string): Email {
  const paragraphs = [
    "Hello,",
    `Thank you for your enquiry. Your reference is ${reference}.`,
    "We'll read what you sent and get in touch to talk it through. Some projects need more information or a site visit before we can give a quote.",
    `${site.name} is a fictional company, and this website is a portfolio demonstration. No real quote or installation will follow.`,
    "If you didn't send this enquiry, you can ignore this email.",
  ];
  return {
    subject: `We have your enquiry: ${reference}`,
    text: paragraphs.join("\n\n"),
    html: page(paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")),
  };
}
