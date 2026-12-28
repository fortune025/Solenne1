import { AfterDark } from "@/components/home/after-dark";
import { ClosingCta } from "@/components/home/closing-cta";
import { DayCycle } from "@/components/home/day-cycle";
import { FaqList } from "@/components/home/faq-list";
import { Hero } from "@/components/home/hero";
import { Pathways } from "@/components/home/pathways";
import { Process } from "@/components/home/process";
import { ProjectsCarousel } from "@/components/home/projects-carousel";
import { ServicesList } from "@/components/home/services-list";
import { site } from "@/config/site";
import { getFaqs, getProjects, getServices } from "@/lib/content";

export default async function HomePage() {
  const [services, projects, faqs] = await Promise.all([
    getServices(),
    getProjects(),
    getFaqs(),
  ]);

  return (
    <>
      <Hero />
      <section className="shell py-24 text-center md:py-40">
        <p className="mx-auto max-w-[30ch] text-balance text-title">
          We begin with how you use power, then build the system around it.
        </p>
        <p className="mx-auto mt-5 max-w-md text-balance text-muted">
          {site.name} assesses, designs, installs and looks after solar systems for homes and
          businesses in Nigeria.
        </p>
      </section>
      <Pathways />
      <DayCycle />
      <AfterDark />
      <ServicesList services={services} />
      <Process title="Dependable power is designed long before it’s installed" />
      {/* The duplex has already filled the day-to-night section. */}
      <ProjectsCarousel projects={projects.filter((project) => project.scene !== "home")} />
      <FaqList faqs={faqs.filter((faq) => faq.featured)} />
      <ClosingCta />
    </>
  );
}
