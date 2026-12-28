"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { site } from "@/config/site";
import { contactMethods } from "@/lib/enquiries/questions";
import type { EnquiryValues } from "@/lib/enquiries/schema";
import { ChoiceField, ConsentField, TextField } from "./fields";

/** Email or phone becomes required, depending on how the customer wants a reply. */
export function ContactFields({ askCompany = false }: { askCompany?: boolean }) {
  const { control, clearErrors } = useFormContext<EnquiryValues>();
  const preferred = useWatch({ control, name: "preferredContact" });
  const previous = useRef(preferred);
  useEffect(() => {
    if (previous.current !== preferred) clearErrors(["email", "phone"]);
    previous.current = preferred;
  }, [preferred, clearErrors]);

  const byEmail = preferred === "email";
  return (
    <>
      <TextField name="name" label="Full name" autoComplete="name" />
      {askCompany && (
        <TextField name="company" label="Company" autoComplete="organization" optional />
      )}
      <ChoiceField name="preferredContact" label="How should we contact you?" options={contactMethods} />
      <div className="grid gap-9 md:grid-cols-2 md:gap-6">
        <TextField name="email" label="Email" type="email" autoComplete="email" optional={!byEmail} />
        <TextField name="phone" label="Phone" type="tel" autoComplete="tel" optional={byEmail} />
      </div>
    </>
  );
}

export function Consent() {
  return (
    <ConsentField>
      I agree that {site.name} may use these details to handle my enquiry, as described in the{" "}
      <Link href="/privacy-policy" target="_blank" className="underline underline-offset-4">
        privacy policy
        <span className="sr-only"> (opens in a new tab)</span>
      </Link>
      .
    </ConsentField>
  );
}
