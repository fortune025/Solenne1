import type { Metadata } from "next";
import { ClosingCta } from "@/components/home/closing-cta";
import { PageIntro } from "@/components/page/page-intro";
import { ProjectCard } from "@/components/page/project-card";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sample projects",
  description: "Illustrative solar projects for homes and businesses, showing how each system would be planned.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageIntro
        title="How we would approach real problems"
        text="These are sample projects, not completed work for real customers. Each one shows how the needs of a building lead to a design."
      />
      {projects.length === 0 ? (
        <p className="shell pb-24 text-lg text-muted">No projects have been published yet.</p>
      ) : (
        <ul className="shell grid gap-x-5 gap-y-16 pb-24 md:grid-cols-2 md:pb-36">
          {projects.map((project, i) => (
            <li key={project.slug} className={i === 0 ? "md:col-span-2" : undefined}>
              <ProjectCard
                project={project}
                heading="h2"
                shape={i === 0 ? "aspect-4/3 md:aspect-21/9" : "aspect-4/3"}
              />
            </li>
          ))}
        </ul>
      )}
      <ClosingCta />
    </>
  );
}
