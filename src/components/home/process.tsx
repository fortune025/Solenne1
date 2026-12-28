type Step = [title: string, text: string];

const before: Step[] = [
  ["Enquiry", "Tell us what you need, in as much or as little detail as you have."],
  ["Requirements", "We ask about your property, energy use, location and goals."],
  ["Assessment", "We size the system from your loads and site. This may include a visit."],
  ["Design and proposal", "You receive a quotation that sets out what the system should support, and what it won't."],
];

const after: Step[] = [
  ["Approval", "You've asked your questions, and we agree a date."],
  ["Installation", "The agreed work is carried out at your property."],
  ["Testing and handover", "We test the system and show you how to use it."],
  ["Support", "Help and any agreed maintenance continue from there."],
];

function Steps({ steps, start }: { steps: Step[]; start: number }) {
  return (
    <ol start={start} className="mt-12 space-y-8 lg:mt-20 lg:space-y-10">
      {steps.map(([title, text], i) => (
        <li key={title} className="grid grid-cols-[3.25rem_1fr] md:grid-cols-[4.5rem_1fr]">
          <span aria-hidden="true" className="text-[2.75rem] font-light leading-[0.85]">
            {start + i}
          </span>
          <div>
            <h4 className="text-heading">{title}</h4>
            <p className="mt-1 max-w-sm opacity-80">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Two halves that meet where the customer decides. */
export function Process({
  title = "What happens after you get in touch",
}: {
  title?: string;
}) {
  const half = "px-[clamp(1.25rem,2.2vw,2.25rem)] py-16 md:py-20 lg:py-28";
  return (
    <section>
      <div className="shell grid gap-6 pb-14 pt-20 md:grid-cols-2 md:items-end md:pb-20 md:pt-32">
        <h2 className="max-w-md text-title">{title}</h2>
        <p className="max-w-md text-muted md:text-lg">
          Some projects need a site visit before we can quote accurately. If yours
          does, we&rsquo;ll tell you early.
        </p>
      </div>
      <div className="grid md:grid-cols-2">
        <div className={`bg-sand ${half}`}>
          <h3 className="text-title">Before you decide</h3>
          <Steps steps={before} start={1} />
        </div>
        <div className={`bg-ink text-paper ${half}`}>
          <h3 className="text-title">Once you say yes</h3>
          <Steps steps={after} start={5} />
        </div>
      </div>
    </section>
  );
}
