"use client";

import Link from "next/link";
import { useRef } from "react";
import { ProjectCard } from "@/components/page/project-card";
import { Arrow } from "@/components/ui/arrow";
import type { Project } from "@/lib/content/types";

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const card = track.current?.firstElementChild;
    if (card) {
      track.current?.scrollBy({
        left: direction * (card.clientWidth + 20),
        behavior: "smooth",
      });
    }
  }

  return (
    <section className="overflow-hidden pb-24 md:pb-36">
      <div className="shell flex items-end justify-between gap-6">
        <div>
          <h2 className="max-w-xl text-title">Different buildings, different systems</h2>
          <p className="mt-4 max-w-md text-muted">
            Sample projects that show how we would approach each kind of property.{" "}
            <Link href="/projects" className="text-text underline underline-offset-4">
              See them all
            </Link>
          </p>
        </div>
        <div className="flex gap-2 max-sm:hidden">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => move(direction)}
              aria-label={direction === 1 ? "Next projects" : "Previous projects"}
              className="grid size-11 place-items-center rounded-full bg-sand transition-colors hover:bg-ink hover:text-paper"
            >
              <Arrow className={`size-4 ${direction === -1 ? "rotate-180" : ""}`} />
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={track}
        className="shell no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto md:mt-16 md:scroll-px-9"
      >
        {projects.map((project) => (
          <li key={project.slug} className="w-[86%] shrink-0 snap-start sm:w-[70%] lg:w-[58%]">
            <ProjectCard project={project} shape="aspect-4/3 md:aspect-16/10" />
          </li>
        ))}
      </ul>
    </section>
  );
}
