"use client";

import { useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { Arrow } from "@/components/ui/arrow";
import type { EnquiryValues } from "@/lib/enquiries/schema";
import type { Finished } from "./use-enquiry";

export function PreviewNotice() {
  return (
    <p className="border-l-2 border-amber bg-sand px-5 py-4">
      This form is a preview. You can try it, but nothing you enter will be saved or sent.
    </p>
  );
}

export function SubmitButton({ children, pendingText }: { children: string; pendingText?: string }) {
  const { isSubmitting } = useFormContext<EnquiryValues>().formState;
  return (
    <button
      type="submit"
      aria-disabled={isSubmitting}
      onClick={(event) => isSubmitting && event.preventDefault()}
      className="group inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-paper transition-colors hover:bg-ink-deep aria-disabled:cursor-wait aria-disabled:bg-muted"
    >
      <span aria-live="polite">{(isSubmitting && pendingText) || children}</span>
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-ink">
        <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}

export function FormProblem() {
  const { errors } = useFormContext<EnquiryValues>().formState;
  const message = errors.root?.server?.message;
  return (
    <div role="alert">
      {message && <p className="border-l-2 border-error bg-sand px-5 py-4">{message}</p>}
    </div>
  );
}

const nextSteps = [
  { title: "We read your answers", text: "Nothing you left blank will count against you." },
  { title: "We get in touch", text: "We'll ask about anything that affects the design." },
  {
    title: "We agree the next step",
    text: "Some projects need a site visit before we can give an accurate quote.",
  },
];

export function Confirmation({
  result,
  onRestart,
  as: Heading = "h1",
}: {
  result: Finished;
  onRestart: () => void;
  as?: "h1" | "h2";
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, []);

  const saved = result.status === "saved";
  return (
    <div className="grid gap-14 lg:grid-cols-2">
      <div>
        <Heading ref={heading} tabIndex={-1} className="max-w-[17ch] text-display outline-none">
          {saved ? "Thank you. We have your enquiry." : "That's the end of the preview"}
        </Heading>
        {saved ? (
          <div className="mt-8 max-w-lg space-y-4 text-lg">
            <p className="text-muted">Your reference</p>
            <p className="text-title">{result.reference}</p>
            <p className="text-muted">
              {result.emailed
                ? "We've emailed you a confirmation with this reference."
                : "Please keep a note of this reference."}
            </p>
          </div>
        ) : (
          <p className="mt-8 max-w-lg text-lg text-muted">
            Your answers passed every check, but nothing was saved or sent. Once enquiries are
            connected, your reference will appear here.
          </p>
        )}
        <button
          type="button"
          onClick={onRestart}
          className="mt-8 min-h-11 cursor-pointer underline underline-offset-6"
        >
          {saved ? "Send another enquiry" : "Start again"}
        </button>
      </div>
      <div>
        <h2 className="text-title">{saved ? "What happens next" : "What would happen next"}</h2>
        <ol className="mt-8 border-b border-line">
          {nextSteps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-6">
              <span aria-hidden="true" className="text-heading text-muted">
                {index + 1}
              </span>
              <div>
                <h3 className="text-heading">{step.title}</h3>
                <p className="mt-1.5 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
