"use client";

import Link from "next/link";
import { useRef } from "react";
import { Scene } from "@/components/art/scene";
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
            Sample projects that show how we would approach each kind of property.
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
          <li key={project.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
            <Link href={`/projects/${project.slug}`} className="group block">
              <div className="relative aspect-4/5 overflow-hidden bg-sand">
                <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-[1.03]">
                  <Scene name={project.scene} />
                </div>
                {project.isSample && (
                  <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-sm">
                    Sample project
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-heading">{project.title}</h3>
              <p className="mt-1.5 text-[0.9375rem]">
                {project.propertyType}, {project.location}
              </p>
              <p className="mt-2 max-w-sm text-muted">{project.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
