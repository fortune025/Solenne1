import { Scene } from "@/components/art/scene";

const reasons = [
  {
    title: "Sized from your loads",
    text: "We start with what you run and when you run it. Equipment comes after that.",
  },
  {
    title: "Explained before you agree",
    text: "Your proposal sets out what the system should support, what it won't, and the assumptions behind it.",
  },
  {
    title: "Tested before handover",
    text: "Commissioning checks come first. Then we show you how to operate the system day to day.",
  },
  {
    title: "Supported afterwards",
    text: "Inspections, fault diagnosis and maintenance remain available once the installation is finished.",
  },
];

export function Approach() {
  return (
    <section className="bg-sand">
      <div className="shell section-space grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <h2 className="max-w-lg text-title">
            Dependable power is designed long before it&rsquo;s installed
          </h2>
          <div className="relative aspect-4/3 overflow-hidden lg:mt-auto">
            <Scene name="battery" />
          </div>
        </div>
        <dl className="self-end">
          {reasons.map((reason) => (
            <div key={reason.title} className="border-t border-text/20 py-7 last:pb-0 md:py-9">
              <dt className="text-heading">{reason.title}</dt>
              <dd className="mt-3 max-w-md text-muted">{reason.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
