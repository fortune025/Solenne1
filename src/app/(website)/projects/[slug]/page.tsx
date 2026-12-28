import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/home/closing-cta";
import { RuledList, TitledSection } from "@/components/page/lists";
import { PageIntro } from "@/components/page/page-intro";
import { SampleLabel } from "@/components/page/project-card";
import { quoteHref } from "@/config/site";
import { getProject, getProjects, getServices } from "@/lib/content";

/** Known pages are prebuilt, so only an unlisted address has to wait. */
export const instant = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const services = (await getServices()).filter((s) => project.relatedServices.includes(s.slug));
  const residential = project.category === "Residential";

  return (
    <>
      <PageIntro
        title={project.title}
        text={project.summary}
        back={{ label: "All projects", href: "/projects" }}
        scene={project.scene}
      >
        {project.isSample && <SampleLabel className="mt-7 inline-block bg-sand" />}
      </PageIntro>

      <dl className="shell grid grid-cols-2 gap-6 border-b border-line py-8 md:grid-cols-3">
        {[
          ["Location", project.location],
          ["Property", project.propertyType],
          ["Type", project.category],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="shell section-space grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-title">The problem</h2>
          <p className="mt-6 max-w-lg text-lg text-muted">{project.challenge}</p>
        </div>
        <div>
          <h2 className="mb-6 text-title">What it had to do</h2>
          <RuledList items={project.requirements} />
        </div>
      </section>

      <TitledSection title="What shaped the design" items={project.considerations} tone="sand" />

      <section className="bg-ink text-paper">
        <div className="shell section-space grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-title">The proposed system</h2>
            <p className="mt-6 max-w-lg text-lg text-paper/85">{project.solution}</p>
          </div>
          <dl className="border-b border-paper/25">
            {project.system.map((item) => (
              <div
                key={item.label}
                className="grid gap-1 border-t border-paper/25 py-4 sm:grid-cols-[9rem_1fr]"
              >
                <dt className="text-paper/70">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell section-space grid gap-10 lg:grid-cols-2 lg:gap-20">
        <h2 className="max-w-md text-title">Services this project would use</h2>
        <div>
          <ul className="border-b border-line">
            {services.map((service) => (
              <li key={service.slug} className="border-t border-line">
                <Link href={service.href} className="block py-5 text-heading underline-offset-6 hover:underline">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
          {project.isSample && (
            <p className="mt-6 max-w-lg text-muted">
              This is an illustrative project, so it has no measured results or
              installation photographs.
            </p>
          )}
        </div>
      </section>

      <ClosingCta
        title="Have a similar building?"
        text="Your system may look quite different. Tell us about your site and we'll start from there."
        links={[
          residential
            ? { label: "Request a home solar quote", href: `${quoteHref}?type=residential` }
            : { label: "Request a commercial assessment", href: `${quoteHref}?type=commercial` },
        ]}
        scene={residential ? "home" : "office"}
      />
    </>
  );
}
