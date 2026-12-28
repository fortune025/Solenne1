import { Approach } from "@/components/home/approach";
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
      <section className="shell section-space">
        <p className="max-w-[34ch] text-title">
          {site.name} assesses, designs, installs and looks after solar systems. We
          begin with how you use power, then build the system around it.
        </p>
      </section>
      <Pathways />
      <DayCycle />
      <ServicesList services={services} />
      <Approach />
      <Process />
      <ProjectsCarousel projects={projects} />
      <FaqList faqs={faqs.filter((faq) => faq.featured)} />
      <ClosingCta />
    </>
  );
}
