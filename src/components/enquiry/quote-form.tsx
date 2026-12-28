"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FormProvider, useFormContext, useWatch, type FieldPath } from "react-hook-form";
import {
  asksCustomerType,
  categories,
  customerTypes,
  isCategory,
  messageLabels,
  questions,
  states,
  timelines,
} from "@/lib/enquiries/questions";
import { emptyValues, type EnquiryValues } from "@/lib/enquiries/schema";
import type { EnquiryType } from "@/lib/content/types";
import { Consent, ContactFields } from "./contact-fields";
import { ChoiceField, SelectField, TextArea, TextField } from "./fields";
import { Confirmation, FormProblem, PreviewNotice, SubmitButton } from "./parts";
import { useEnquiry, useFinished, type Finished, type FormSettings } from "./use-enquiry";

const steps: { name: string; title: string; fields: FieldPath<EnquiryValues>[] }[] = [
  { name: "Type of enquiry", title: "What do you need help with?", fields: ["category"] },
  {
    name: "Your project",
    title: "Tell us about the project",
    fields: ["customerType", "details", "state", "city", "timeline", "message"],
  },
  {
    name: "Your details",
    title: "How can we reach you?",
    fields: ["name", "company", "preferredContact", "email", "phone", "consent"],
  },
];

const stepWith = (names: string[]) =>
  steps.findIndex(({ fields }) =>
    fields.some((field) => names.some((name) => name === field || name.startsWith(`${field}.`))),
  );

const stateOptions = states.map((state) => ({ value: state, label: state }));

/** The heading and progress shown beside the form, and alone while it loads. */
export function QuoteAside({ step, children }: { step?: number; children?: React.ReactNode }) {
  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <h1 className="text-display">Request a quote</h1>
      <p className="mt-6 max-w-md text-lg text-muted">
        Answer what you can. If you don&apos;t know something, leave it out and we&apos;ll work
        through it with you.
      </p>
      {children}
      {step !== undefined && (
        <ol className="mt-10 flex gap-2 lg:mt-14 lg:block lg:max-w-xs lg:border-b lg:border-line">
          {steps.map(({ name }, index) => (
            <li
              key={name}
              aria-current={index === step ? "step" : undefined}
              className={`flex-1 border-t-2 pt-3 lg:flex lg:gap-5 lg:border-t lg:py-4 ${
                index <= step ? "border-ink" : "border-line text-muted"
              } lg:border-line`}
            >
              <span className="lg:w-4">
                {index + 1}
                <span className="sr-only">{index < step ? " (done)" : ""}</span>
              </span>
              <span className={`max-lg:sr-only ${index === step ? "underline underline-offset-6" : ""}`}>
                {name}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function QuoteForm(settings: FormSettings) {
  const search = useSearchParams();
  const type = search.get("type");
  const [finished, setFinished] = useFinished();
  if (finished) return <Confirmation result={finished} onRestart={() => setFinished(null)} />;
  const initial = isCategory(type) ? type : "";
  const run = search.get("run") ?? "";
  return (
    <QuoteSteps
      key={`${initial}/${run}`}
      initial={initial}
      appliances={knownAppliances(run)}
      settings={settings}
      onFinished={setFinished}
    />
  );
}

/** The homepage's after-dark section passes on what was chosen. */
const knownAppliances = (run: string) => {
  const options = questions.residential.find(({ id }) => id === "appliances")?.options ?? [];
  return options.map(({ value }) => value).filter((value) => run.split(",").includes(value));
};

function QuoteSteps({
  initial,
  appliances,
  settings,
  onFinished,
}: {
  initial: EnquiryType | "";
  appliances: string[];
  settings: FormSettings;
  onFinished: (result: Finished) => void;
}) {
  const [step, setStep] = useState(initial ? 1 : 0);
  const [defaults] = useState(() => {
    const values = emptyValues("quote", initial);
    return { ...values, details: { ...values.details, appliances } };
  });
  const { form, send, spamCheck } = useEnquiry(defaults, settings, onFinished);
  const chosen = useWatch({ control: form.control, name: "category" });
  const customerType = useWatch({ control: form.control, name: "customerType" });
  const category = isCategory(chosen) ? chosen : null;

  const heading = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(step);
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const goTo = (next: number) => {
    form.clearErrors("root");
    setStep(next);
  };
  const goToProblem = (names: string[]) => {
    const index = stepWith(names);
    if (index !== -1) setStep(index);
  };
  const next = async () => {
    const valid = await form.trigger(steps[step].fields, { shouldFocus: true, shouldTouch: true });
    if (valid) goTo(step + 1);
  };
  const last = step === steps.length - 1;
  const submit = form.handleSubmit(
    async (values) => goToProblem(await send(values)),
    (errors) => goToProblem(Object.keys(errors)),
  );

  return (
    <FormProvider {...form}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <QuoteAside step={step}>
          {settings.preview && (
            <div className="mt-8 max-w-md">
              <PreviewNotice />
            </div>
          )}
        </QuoteAside>
        <form
          noValidate
          onSubmit={(event) => {
            if (last) return submit(event);
            event.preventDefault();
            void next();
          }}
        >
          <h2 ref={heading} tabIndex={-1} className="scroll-mt-28 text-title outline-none">
            <span className="sr-only">
              Step {step + 1} of {steps.length}:{" "}
            </span>
            {steps[step].title}
          </h2>

          <div className="mt-10 space-y-9">
            {step === 0 && <CategoryChoice />}

            {step === 1 && category && (
              <>
                {asksCustomerType(category) && (
                  <ChoiceField name="customerType" label="Is this for a home or a business?" options={customerTypes} optional />
                )}
                <div className="grid gap-x-6 gap-y-9 md:grid-cols-2">
                  <SelectField name="state" label="State" options={stateOptions} />
                  <TextField name="city" label="City or area" autoComplete="address-level2" optional />
                  {questions[category].map((question) => {
                    const props = {
                      name: `details.${question.id}` as const,
                      label: question.label,
                      options: question.options,
                      optional: true,
                    };
                    return question.kind === "select" ? (
                      <SelectField key={question.id} {...props} />
                    ) : (
                      <div key={question.id} className="md:col-span-2">
                        <ChoiceField {...props} type={question.kind === "radio" ? "radio" : "checkbox"} />
                      </div>
                    );
                  })}
                  <SelectField name="timeline" label="When do you hope to start?" options={timelines} optional />
                </div>
                <TextArea name="message" label={messageLabels[category]} optional={category !== "other"} />
              </>
            )}

            {last && (
              <>
                <ContactFields askCompany={category === "commercial" || customerType === "business"} />
                <Consent />
                {spamCheck}
              </>
            )}

            <FormProblem />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <SubmitButton key={last ? "send" : "next"} pendingText="Sending">
              {last ? "Send enquiry" : "Continue"}
            </SubmitButton>
            {step > 0 && (
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                className="min-h-11 cursor-pointer underline underline-offset-6"
              >
                Back
              </button>
            )}
          </div>
        </form>
      </div>
    </FormProvider>
  );
}

function CategoryChoice() {
  const { register, formState } = useFormContext<EnquiryValues>();
  const error = formState.errors.category?.message;
  return (
    <fieldset aria-describedby={error ? "category-error" : undefined}>
      <legend className="sr-only">What do you need help with?</legend>
      <div className="border-b border-line">
        {categories.map((category) => (
          <label
            key={category.value}
            className="group flex cursor-pointer items-center gap-5 border-t border-line py-5 has-focus-visible:outline-2 has-focus-visible:outline-amber"
          >
            <input type="radio" value={category.value} {...register("category")} className="peer sr-only" />
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-full border border-muted transition-colors group-hover:border-text peer-checked:border-ink peer-checked:bg-ink peer-checked:*:opacity-100"
            >
              <span className="size-2 rounded-full bg-paper opacity-0" />
            </span>
            <span>
              <span className="block text-heading">{category.label}</span>
              <span className="mt-0.5 block text-muted">{category.hint}</span>
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id="category-error" role="alert" className="mt-4 text-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
