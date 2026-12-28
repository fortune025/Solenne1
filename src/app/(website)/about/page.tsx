import type { Metadata } from "next";
import { Scene } from "@/components/art/scene";
import { ClosingCta } from "@/components/home/closing-cta";
import { TitledSection } from "@/components/page/lists";
import { PageIntro } from "@/components/page/page-intro";
import { quoteHref, site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `How ${site.name} approaches solar design, installation and support for homes and businesses in Nigeria.`,
};

const values = [
  { title: "Reliability", text: "We design for the conditions a system will really face, including heat, dust and long outages." },
  { title: "Professionalism", text: "Every project follows the same path, from assessment through to handover." },
  { title: "Transparency", text: "We put specifications, costs and limitations in plain words, before you agree to anything." },
  { title: "Customer commitment", text: "Support continues after installation day." },
  { title: "Technical competence", text: "Recommendations come from your requirements and your site, not from what is in stock." },
];

const checks = [
  { title: "Before work starts", text: "We confirm the loads, review the roof and wiring, and agree the scope in writing." },
  { title: "During installation", text: "Mounting, cable routes, protection and earthing are checked against the design as work proceeds." },
  { title: "Before handover", text: "The system is tested in operation, including the change from grid to backup supply where fitted." },
  { title: "At handover", text: "You see how to read the system, what it supports and what to do if something looks wrong." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Good solar starts with careful listening"
        text={`${site.name} designs, installs and supports solar systems for homes and businesses. We work from how you use energy, and we're clear about what a system can and can't do.`}
        scene="home-dusk"
      />
      <section className="shell section-space grid gap-14 md:grid-cols-2">
        <div>
          <h2 className="text-muted">Our mission</h2>
          <p className="mt-4 max-w-[26ch] text-title">
            To help people and organisations gain more control over their energy.
          </p>
        </div>
        <div>
          <h2 className="text-muted">Our vision</h2>
          <p className="mt-4 max-w-[26ch] text-title">
            Dependable solar infrastructure across Nigeria and, over time, beyond.
          </p>
        </div>
      </section>
      <section className="bg-ink text-paper">
        <div className="shell section-space grid gap-12 lg:grid-cols-2 lg:gap-20">
          <h2 className="max-w-md text-title">Why the idea began with the load, not the panel</h2>
          <div className="max-w-xl space-y-5 text-lg text-paper/85">
            <p>
              Solar is often sold as a package: this many panels, that size of
              inverter. It&rsquo;s quick to quote, but it says little about whether your
              lights will stay on until morning.
            </p>
            <p>
              {site.name} was imagined the other way round. The first conversation is
              about what you run, when you run it and what you can&rsquo;t afford to
              lose. The equipment list comes last.
            </p>
          </div>
        </div>
      </section>
      <TitledSection title="What we hold ourselves to" items={values} />
      <section className="shell pb-4">
        <div className="relative aspect-16/9 overflow-hidden bg-sand md:aspect-21/9">
          <Scene name="battery" />
        </div>
      </section>
      <TitledSection
        title="How we check our work"
        text="Quality is easier to trust when you know what is checked, and when."
        items={checks}
      />
      <ClosingCta
        title="Talk through your options"
        text="You don't need a finished plan. An assessment is a good place to start."
        links={[{ label: "Book an assessment", href: `${quoteHref}?type=consultation` }]}
      />
    </>
  );
}
