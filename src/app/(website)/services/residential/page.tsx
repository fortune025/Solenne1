import type { Metadata } from "next";
import { ClosingCta } from "@/components/home/closing-cta";
import { FaqList } from "@/components/home/faq-list";
import { Process } from "@/components/home/process";
import { DataTable, RuledList, TitledSection } from "@/components/page/lists";
import { PageIntro } from "@/components/page/page-intro";
import { quoteHref } from "@/config/site";
import { getFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solar for homes",
  description:
    "Home solar and battery systems in Nigeria, sized around your appliances, your roof and the hours you need power.",
};

const action = { label: "Request a home solar quote", href: `${quoteHref}?type=residential` };

const challenges = [
  { title: "Power that comes and goes", text: "Food spoils, work stops and evenings are planned around the supply." },
  { title: "The cost of running a generator", text: "Fuel is only part of it. There is servicing, noise and starting it in the rain." },
  { title: "Not knowing what size to buy", text: "Too small disappoints. Too large ties up money you could have used elsewhere." },
];

const loads = [
  ["Often straightforward", "LED lights, fans, television, internet, phones and laptops", "Low demand, even over long hours"],
  ["Needs planning", "Refrigerator, freezer, washing machine, small water pump", "Motors draw extra power when they start"],
  ["Changes the size", "Air conditioning, electric cooking, water heater, iron", "High demand, so running times matter"],
];

const factors = [
  { title: "What runs at the same time", text: "This sets the size of the inverter." },
  { title: "Hours of use after dark", text: "This sets how much battery storage you need." },
  { title: "Your roof", text: "Space, direction, shade and condition decide how many panels fit and how well they perform." },
  { title: "Your grid supply", text: "A home with a few hours of supply a day needs a different balance from one with short outages." },
  { title: "Your budget and plans", text: "You can often start with the essentials and extend later, if the design allows for it." },
];

export default async function ResidentialPage() {
  const faqs = await getFaqs();
  return (
    <>
      <PageIntro
        title="Solar that fits the way your home runs"
        text="We help you decide what matters most, from evening lights to a full working day, and design a system around it."
        action={action}
        scene="home"
        layout="beside"
      />
      <TitledSection title="Problems we hear at home" items={challenges} />
      <section className="bg-ink text-paper">
        <div className="shell section-space">
          <h2 className="max-w-lg text-title">Which appliances can solar support?</h2>
          <p className="mt-5 max-w-lg text-paper/80">
            Most can be supported by a large enough system. The useful question is what
            each one does to the size and cost.
          </p>
          <div className="mt-12 [&_*]:border-paper/25! [&_caption]:text-paper/70! [&_thead_th]:text-paper/70!">
            <DataTable
              caption="A general guide. Your own appliances and habits may change it."
              head={["Effect on the system", "Examples", "Why"]}
              rows={loads}
            />
          </div>
        </div>
      </section>
      <TitledSection
        title="What decides the size of your system"
        text="We go through each of these in the assessment, so the recommendation makes sense to you."
        items={factors}
      />
      <section className="bg-sand">
        <div className="shell section-space grid gap-14 md:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="mb-8 text-title">Ways we can help</h2>
            <RuledList
              items={[
                "A complete solar and battery system",
                "Inverter and battery backup, with or without panels",
                "Adding panels to a compatible inverter system",
                "Inspection and repair of an existing system",
              ]}
            />
          </div>
          <div>
            <h2 className="mb-8 text-title">Homes we work with</h2>
            <RuledList
              items={[
                "Bungalows and detached houses",
                "Duplexes and terraces",
                "Flats, where roof access and permission allow",
                "Estates and new developments",
              ]}
            />
          </div>
        </div>
      </section>
      <Process title="From first message to first evening" />
      <FaqList
        title="Common questions from homeowners"
        faqs={faqs.filter((faq) =>
          ["Sizing and assessment", "Inverters and batteries"].includes(faq.topic),
        )}
      />
      <ClosingCta links={[action]} />
    </>
  );
}
