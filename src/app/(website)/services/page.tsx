import type { Metadata } from "next";
import Link from "next/link";
import { Scene } from "@/components/art/scene";
import { ClosingCta } from "@/components/home/closing-cta";
import { Pathways } from "@/components/home/pathways";
import { Process } from "@/components/home/process";
import { RuledList } from "@/components/page/lists";
import { PageIntro } from "@/components/page/page-intro";
import { Arrow } from "@/components/ui/arrow";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Solar installation, inverter and battery systems, commercial energy, maintenance and energy assessment.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageIntro
        title="Five services, one complete system"
        text="Choose a single service or have us look after the whole project. Every one begins with what you need the system to do."
      />
      <div className="shell">
        {services.map((service) => (
          <section
            key={service.slug}
            className="grid gap-x-12 gap-y-8 border-t border-line py-12 md:grid-cols-2 md:py-16 lg:grid-cols-[1fr_1fr_1fr]"
          >
            <div className="relative aspect-4/3 overflow-hidden bg-sand md:max-lg:col-span-2 md:max-lg:aspect-21/9">
              <Scene name={service.scene} />
            </div>
            <div>
              <h2 className="text-title">{service.title}</h2>
              <p className="mt-5 max-w-md text-muted">{service.intro}</p>
              <Link href={service.href} className="group mt-6 inline-flex items-center gap-3 py-2">
                <span className="underline decoration-1 underline-offset-6">
                  About {service.title.toLowerCase()}
                </span>
                <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div>
              <h3 className="mb-4 text-muted">What it can include</h3>
              <RuledList items={service.scope} className="text-[0.9375rem]" />
            </div>
          </section>
        ))}
      </div>
      <div className="bg-sand">
        <Process />
      </div>
      <div className="pt-24 md:pt-36">
        <Pathways />
      </div>
      <ClosingCta />
    </>
  );
}
