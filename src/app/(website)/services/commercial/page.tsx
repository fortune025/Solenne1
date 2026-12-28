import type { Metadata } from "next";
import { ClosingCta } from "@/components/home/closing-cta";
import { Process } from "@/components/home/process";
import { DataTable, RuledList, TitledSection } from "@/components/page/lists";
import { PageIntro } from "@/components/page/page-intro";
import { ProjectCard } from "@/components/page/project-card";
import { quoteHref } from "@/config/site";
import { getProjects, getService } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solar for businesses",
  description:
    "Commercial solar assessment, design and installation for offices, clinics, schools, hotels, shops and industrial sites in Nigeria.",
};

const action = { label: "Request a commercial assessment", href: `${quoteHref}?type=commercial` };

const challenges = [
  { title: "Work stops when power does", text: "Tills, servers, machines and cold rooms all feel an outage differently, and some take hours to recover." },
  { title: "Generator costs are hard to predict", text: "Fuel prices, servicing and running hours all move, which makes budgets difficult to hold." },
  { title: "The site keeps changing", text: "New equipment, tenants or shifts can outgrow a system that was sized for a single day." },
];

const industries = [
  ["Offices", "Computers, networks, lighting", "Demand follows the working day"],
  ["Hotels", "Refrigeration, water, guest rooms", "High use in the evening and overnight"],
  ["Clinics and hospitals", "Refrigeration, records, medical equipment", "A clear order of priority and more than one backup"],
  ["Schools", "Lighting, computer rooms, water", "Term dates and daytime use"],
  ["Shops and shopping centres", "Tills, lighting, cold storage", "Opening hours and shared supplies"],
  ["Factories and warehouses", "Motors, lighting, packing lines", "Starting current and shift patterns"],
];

const planning = [
  { title: "Measure the load", text: "We review bills, equipment and operating hours. Where estimates aren't enough, we may recommend metering for a period." },
  { title: "Rank the equipment", text: "Together we decide what must never stop, what can wait and what can stay on the grid or generator." },
  { title: "Check the building", text: "Roof structure, cable routes, equipment space and access are reviewed before the layout is fixed." },
  { title: "Plan the work around you", text: "Connections and shutdowns are scheduled with your team to limit disruption." },
  { title: "Allow for what's next", text: "Where growth is likely and the site allows it, we leave room for more panels, storage or inverters." },
];

export default async function CommercialPage() {
  const [projects, service] = await Promise.all([getProjects(), getService("commercial")]);
  const samples = projects.filter((project) => project.category === "Commercial");
  return (
    <>
      <PageIntro
        title="Energy planned around your operation"
        text="We look at what your business runs, when it runs and what an outage costs you, then plan a system your team can manage."
        action={action}
        scene="warehouse"
      />
      <TitledSection title="What unreliable power does to a business" items={challenges} />
      <section className="bg-ink text-paper">
        <div className="shell section-space">
          <h2 className="max-w-lg text-title">Every kind of site has its own pattern</h2>
          <div className="mt-12 [&_*]:border-paper/25! [&_caption]:text-paper/70! [&_thead_th]:text-paper/70!">
            <DataTable
              caption="Typical examples. Your assessment uses your own equipment and hours."
              head={["Site", "Common priorities", "What shapes the design"]}
              rows={industries}
            />
          </div>
        </div>
      </section>
      <TitledSection
        title="How we plan a commercial project"
        text="Larger sites need more preparation, so more is settled before a quotation."
        items={planning}
      />
      {service && (
        <section className="bg-sand">
          <div className="shell section-space grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="max-w-md text-title">What your project can include</h2>
              <p className="mt-5 max-w-md text-muted">
                Your proposal sets out which of these apply, along with maintenance
                options after commissioning.
              </p>
            </div>
            <RuledList items={service.scope} />
          </div>
        </section>
      )}
      <Process title="From assessment to a working system" />
      <section className="shell pb-24 md:pb-36">
        <h2 className="max-w-lg text-title">How we would approach three sites</h2>
        <ul className="mt-12 grid gap-x-5 gap-y-14 md:grid-cols-3">
          {samples.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
      <ClosingCta
        title="Tell us what can't go offline"
        text="A short description of your site is enough to begin. We'll ask for technical details when they're needed."
        links={[action]}
        scene="office"
      />
    </>
  );
}
