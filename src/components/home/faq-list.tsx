import type { Faq } from "@/lib/content/types";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="shell grid gap-12 pb-24 md:pb-36 lg:grid-cols-2">
      <h2 className="max-w-md text-title">Questions worth asking first</h2>
      <div className="border-b border-line">
        {faqs.map((faq) => (
          <details key={faq.question} name="faq" className="group border-t border-line">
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
    </section>
  );
}
