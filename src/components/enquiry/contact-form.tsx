"use client";

import { FormProvider } from "react-hook-form";
import { emptyValues } from "@/lib/enquiries/schema";
import { Consent, ContactFields } from "./contact-fields";
import { TextArea } from "./fields";
import { Confirmation, FormProblem, PreviewNotice, SubmitButton } from "./parts";
import { useEnquiry, useFinished, type Finished, type FormSettings } from "./use-enquiry";

export function ContactForm(settings: FormSettings) {
  const [finished, setFinished] = useFinished();
  if (finished) {
    return <Confirmation as="h2" result={finished} onRestart={() => setFinished(null)} />;
  }
  return <Fields settings={settings} onFinished={setFinished} />;
}

function Fields({
  settings,
  onFinished,
}: {
  settings: FormSettings;
  onFinished: (result: Finished) => void;
}) {
  const { form, send, spamCheck } = useEnquiry(emptyValues("contact", "other"), settings, onFinished);
  return (
    <FormProvider {...form}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className="text-title">Send us a message</h2>
          <p className="mt-5 max-w-md text-muted">
            For anything that doesn&apos;t need a quote yet.
          </p>
          {settings.preview && (
            <div className="mt-8 max-w-md">
              <PreviewNotice />
            </div>
          )}
        </div>
        <form noValidate className="space-y-9" onSubmit={form.handleSubmit(async (values) => void (await send(values)))}>
          <TextArea name="message" label="How can we help?" />
          <ContactFields />
          <Consent />
          {spamCheck}
          <FormProblem />
          <SubmitButton pendingText="Sending">Send message</SubmitButton>
        </form>
      </div>
    </FormProvider>
  );
}
