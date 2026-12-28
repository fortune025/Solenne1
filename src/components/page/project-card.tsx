import Link from "next/link";
import { Scene } from "@/components/art/scene";
import type { Project } from "@/lib/content/types";

export function SampleLabel({ className = "" }: { className?: string }) {
  return (
    <span className={`rounded-full bg-paper px-3 py-1 text-sm text-text ${className}`}>
      Sample project
    </span>
  );
}

export function ProjectCard({
  project,
  shape = "aspect-4/5",
  heading: Heading = "h3",
}: {
  project: Project;
  shape?: string;
  heading?: "h2" | "h3";
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-sand ${shape}`}>
        <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-[1.03]">
          <Scene name={project.scene} />
        </div>
        {project.isSample && <SampleLabel className="absolute left-4 top-4" />}
      </div>
      <Heading className="mt-5 text-heading">{project.title}</Heading>
      <p className="mt-1.5 text-[0.9375rem]">
        {project.propertyType}, {project.location}
      </p>
      <p className="mt-2 max-w-md text-muted">{project.summary}</p>
    </Link>
  );
}
