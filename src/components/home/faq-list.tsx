import Link from "next/link";
import type { Faq } from "@/lib/content/types";

/** Opening one answer closes the others that share the same group name. */
export function FaqItems({ faqs, group }: { faqs: Faq[]; group: string }) {
  return (
    <div className="border-b border-line">
      {faqs.map((faq) => (
        <details key={faq.question} name={group} className="group border-t border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-heading">
            {faq.question}
            <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1.5 size-4 shrink-0">
              <path d="M1 8h14" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M8 1v14"
                stroke="currentColor"
                strokeWidth="1.4"
                className="origin-center transition-transform group-open:scale-y-0"
              />
            </svg>
          </summary>
          <p className="max-w-xl pb-7 text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqList({
  faqs,
  title = "Questions worth asking first",
}: {
  faqs: Faq[];
  title?: string;
}) {
  return (
    <section className="shell grid gap-12 pb-24 pt-4 md:pb-36 lg:grid-cols-2">
      <div>
        <h2 className="max-w-md text-title">{title}</h2>
        <p className="mt-4 text-muted">
          <Link href="/faq" className="text-text underline underline-offset-4">
            Read all the questions
          </Link>
        </p>
      </div>
      <FaqItems faqs={faqs} group="faq" />
    </section>
  );
}
