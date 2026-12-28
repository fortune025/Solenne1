"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Scene } from "@/components/art/scene";
import { SampleLabel } from "@/components/page/project-card";
import { Arrow } from "@/components/ui/arrow";
import type { Project } from "@/lib/content/types";

/** Left edge of a card, measured from the middle of the screen.
    --a is the width of the centre card, --b of the others and --g the gap. */
function position(offset: number) {
  if (offset <= 0) return `calc(var(--a) / -2 + ${offset} * (var(--b) + var(--g)))`;
  return `calc(var(--a) / 2 + var(--g) + ${offset - 1} * (var(--b) + var(--g)))`;
}

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const [step, setStep] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Repeating the set lets a card leave one side and return on the other out of sight.
  const copies = Math.ceil(8 / projects.length);
  const cards = Array.from({ length: copies }, () => projects).flat();
  const half = Math.floor(cards.length / 2);
  const wrap = (value: number, size: number) => ((value % size) + size) % size;
  const current = wrap(step, projects.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sample projects"
      className="overflow-hidden py-20 md:py-32"
    >
      <div className="shell text-center">
        <h2 className="text-title">Different buildings, different systems</h2>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Sample projects that show how we would approach each kind of property.{" "}
          <Link href="/projects" className="text-text underline underline-offset-4">
            See them all
          </Link>
        </p>
        <div className="mt-10 flex items-center justify-between md:mt-14">
          <CarouselButton label="Previous project" back onPress={() => setStep(step - 1)} />
          <div aria-hidden="true" className="flex items-center gap-2 rounded-full bg-sand px-4 py-3">
            {projects.map((project, i) => (
              <span
                key={project.slug}
                className={`h-1.5 rounded-full transition-[width,background-color] ${
                  i === current ? "w-6 bg-ink" : "w-1.5 bg-ink/35"
                }`}
              />
            ))}
          </div>
          <CarouselButton label="Next project" onPress={() => setStep(step + 1)} />
        </div>
        <p aria-live="polite" className="sr-only">
          Project {current + 1} of {projects.length}: {projects[current].title}
        </p>
      </div>

      <ul
        onTouchStart={(event) => {
          touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
        }}
        onTouchEnd={(event) => {
          if (!touch.current) return;
          const x = event.changedTouches[0].clientX - touch.current.x;
          const y = event.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) setStep(step + (x < 0 ? 1 : -1));
        }}
        className="mt-6 grid touch-pan-y [--a:78vw] [--b:50vw] [--g:1rem] md:mt-8 md:[--a:56vw] md:[--b:30vw] md:[--g:1.75rem] xl:[--a:min(44vw,48rem)] xl:[--b:min(23vw,25rem)]"
      >
        {cards.map((project, i) => {
          const offset = wrap(i - step + half - 1, cards.length) - half + 1;
          const centred = offset === 0;
          // The outermost places are off screen, so a card can change sides there unseen.
          const outermost = offset === half || offset === 1 - half;
          return (
            <li
              key={i}
              aria-hidden={!centred}
              onClick={Math.abs(offset) === 1 ? () => setStep(step + offset) : undefined}
              className={`relative left-1/2 col-start-1 row-start-1 ${
                outermost ? "invisible" : "transition-[translate,width]"
              } ${Math.abs(offset) === 1 ? "cursor-pointer" : ""}`}
              style={{ translate: position(offset), width: centred ? "var(--a)" : "var(--b)" }}
            >
              <Link href={`/projects/${project.slug}`} inert={!centred} className="group block">
                <div className="relative aspect-4/3 overflow-hidden bg-sand">
                  <div className="absolute inset-0 transition-transform group-hover:scale-[1.025]">
                    <Scene name={project.scene} sizes="(min-width: 768px) 60vw, 110vw" />
                  </div>
                  {project.isSample && <SampleLabel className="absolute left-4 top-4" />}
                </div>
                <div
                  className={`w-(--a) pt-5 transition-opacity ${centred ? "delay-150" : "opacity-0 duration-200"}`}
                >
                  <h3 className="text-heading">{project.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem]">
                    {project.propertyType}, {project.location}
                  </p>
                  <p className="mt-2 max-w-md text-muted">{project.summary}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function CarouselButton({
  label,
  back = false,
  onPress,
}: {
  label: string;
  back?: boolean;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPress}
      aria-label={label}
      className="grid size-11 place-items-center rounded-full bg-sand transition-colors hover:bg-ink hover:text-paper"
    >
      <Arrow className={`size-4 ${back ? "rotate-180" : ""}`} />
    </button>
  );
}
