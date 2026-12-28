const steps = [
  ["Enquiry", "Tell us what you need, in as much or as little detail as you have."],
  ["Requirements", "We ask about your property, energy use, location and goals."],
  ["Assessment", "We review your loads and site. This may include a visit."],
  ["Design and proposal", "You receive a recommendation, scope and quotation."],
  ["Approval", "Review it, ask questions, and agree a date when you're ready."],
  ["Installation", "The agreed work is carried out at your property."],
  ["Testing and handover", "We test the system and show you how to use it."],
  ["Support", "Help and any agreed maintenance continue from there."],
];

export function Process({
  title = "What happens after you get in touch",
}: {
  title?: string;
}) {
  return (
    <section className="shell section-space">
      <div className="grid gap-6 md:grid-cols-2">
        <h2 className="max-w-md text-title">{title}</h2>
        <p className="max-w-md text-muted md:justify-self-end md:text-lg">
          Some projects need a site visit before we can quote accurately. If yours
          does, we&rsquo;ll tell you early.
        </p>
      </div>
      <ol className="mt-14 grid gap-x-5 sm:grid-cols-2 md:mt-20 md:gap-y-14 lg:grid-cols-4">
        {steps.map(([title, text], i) => (
          <li
            key={title}
            className="grid grid-cols-[3.5rem_1fr] border-t border-line py-6 sm:block sm:pb-8 sm:pr-6"
          >
            <span aria-hidden="true" className="text-[2.5rem] font-light leading-none md:text-[4rem]">
              {i + 1}
            </span>
            <div>
              <h3 className="text-heading sm:mt-8">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
