import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/home/closing-cta";
import { RuledList, TitledSection } from "@/components/page/lists";
import { PageIntro } from "@/components/page/page-intro";
import { ProjectCard } from "@/components/page/project-card";
import { quoteHref } from "@/config/site";
import { getProjects, getService, getServices } from "@/lib/content";

/** Commercial has its own page, at a fixed route. */
const ownPage = "commercial";

/** Known pages are prebuilt, so only an unlisted address has to wait. */
export const instant = false;

export async function generateStaticParams() {
  const services = await getServices();
  return services.filter((s) => s.slug !== ownPage).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = await getService((await params).slug);
  return service ? { title: service.title, description: service.summary } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const related = (await getProjects())
    .filter((project) => project.relatedServices.includes(slug))
    .slice(0, 2);
  const action = {
    label: service.action,
    href: `${quoteHref}?type=${service.enquiryType}`,
  };

  return (
    <>
      <PageIntro
        title={service.title}
        text={service.intro}
        back={{ label: "All services", href: "/services" }}
        action={action}
        scene={service.scene}
        layout="beside"
      />
      <TitledSection title="Worth knowing before you decide" items={service.points} />
      <section className="bg-sand">
        <div className="shell section-space grid gap-14 md:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="mb-8 text-title">What it can include</h2>
            <RuledList items={service.scope} />
          </div>
          <div>
            <h2 className="mb-8 text-title">Helpful to have ready</h2>
            <RuledList items={service.prepare} />
            <p className="mt-6 max-w-md text-muted">
              None of this is essential. If you don&rsquo;t have it, send your enquiry
              anyway.
            </p>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="shell section-space">
          <h2 className="max-w-lg text-title">How this could look in practice</h2>
          <ul className="mt-12 grid gap-x-5 gap-y-14 md:grid-cols-2">
            {related.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} shape="aspect-4/3" />
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className={related.length > 0 ? "" : "pt-24 md:pt-36"}>
        <ClosingCta links={[action]} />
      </div>
    </>
  );
}
