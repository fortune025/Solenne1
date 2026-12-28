"use client";

import { useFormContext, type FieldPath } from "react-hook-form";
import type { Option } from "@/lib/enquiries/questions";
import type { EnquiryValues } from "@/lib/enquiries/schema";

type Name = FieldPath<EnquiryValues>;
type FieldProps = { name: Name; label: string; optional?: boolean; hint?: string };

function useField(name: Name, hint?: string) {
  const { register, getFieldState, formState } = useFormContext<EnquiryValues>();
  const message = getFieldState(name, formState).error?.message;
  const error = typeof message === "string" ? message : undefined;
  const id = name.replace(".", "-");
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return {
    id,
    error,
    props: {
      ...register(name),
      "aria-invalid": Boolean(error),
      "aria-describedby": describedBy || undefined,
    },
  };
}

const Optional = () => <span className="text-muted"> (optional)</span>;

function Notes({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return (
    <>
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-[0.9375rem] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex gap-2 text-[0.9375rem] text-error">
          <span aria-hidden="true">!</span>
          {error}
        </p>
      )}
    </>
  );
}

const control =
  "mt-2 block min-h-12 w-full rounded-none border-0 border-b border-muted bg-transparent py-2.5 text-lg transition-colors hover:border-text focus:border-text aria-invalid:border-error";

export function TextField({
  name,
  label,
  optional,
  hint,
  ...input
}: FieldProps & Pick<React.ComponentProps<"input">, "type" | "autoComplete" | "inputMode">) {
  const { id, error, props } = useField(name, hint);
  return (
    <div>
      <label htmlFor={id}>
        {label}
        {optional && <Optional />}
      </label>
      <input id={id} type="text" {...input} {...props} className={control} />
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

export function TextArea({ name, label, optional, hint }: FieldProps) {
  const { id, error, props } = useField(name, hint);
  return (
    <div>
      <label htmlFor={id}>
        {label}
        {optional && <Optional />}
      </label>
      <textarea id={id} rows={4} {...props} className={`${control} field-sizing-content min-h-32 resize-y`} />
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

export function SelectField({ name, label, optional, hint, options }: FieldProps & { options: Option[] }) {
  const { id, error, props } = useField(name, hint);
  return (
    <div>
      <label htmlFor={id}>
        {label}
        {optional && <Optional />}
      </label>
      <div className="relative">
        <select id={id} {...props} className={`${control} appearance-none truncate pr-8`}>
          <option value="">Choose</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-1 top-1/2 size-3.5 -translate-y-1/2"
        >
          <path d="m2 5 6 6 6-6" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </div>
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

/** A group of pills. Radios allow one answer and checkboxes allow several. */
export function ChoiceField({
  name,
  label,
  optional,
  hint,
  options,
  type = "radio",
}: FieldProps & { options: Option[]; type?: "radio" | "checkbox" }) {
  const { id, error, props } = useField(name, hint);
  const { "aria-describedby": describedBy, "aria-invalid": invalid, ...input } = props;
  return (
    <fieldset aria-describedby={describedBy}>
      <legend>
        {label}
        {optional && <Optional />}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-11 cursor-pointer items-center rounded-full border border-muted px-5 py-2 transition-colors hover:border-text has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-amber"
          >
            <input
              type={type}
              value={option.value}
              aria-invalid={type === "checkbox" ? invalid : undefined}
              {...input}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
      <Notes id={id} hint={hint} error={error} />
    </fieldset>
  );
}

export function ConsentField({ children }: { children: React.ReactNode }) {
  const { id, error, props } = useField("consent");
  return (
    <div>
      <label className="flex cursor-pointer gap-4">
        <input
          id={id}
          type="checkbox"
          {...props}
          className="mt-0.5 size-6 shrink-0 cursor-pointer accent-ink"
        />
        <span className="max-w-xl">{children}</span>
      </label>
      <Notes id={id} error={error} />
    </div>
  );
}
