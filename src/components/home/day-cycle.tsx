"use client";

import { transform, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import dawn from "../../../public/media/home/dawn.jpg";
import dusk from "../../../public/media/home/dusk.jpg";
import midday from "../../../public/media/home/midday.jpg";
import night from "../../../public/media/home/night.jpg";

/** "at" is how far through the section each stage is fully shown. */
const stages = [
  {
    title: "Dawn",
    at: 0,
    image: dawn,
    text: "The system wakes with the sun, and the panels begin to produce.",
    panels: "Starting",
    battery: "In reserve",
  },
  {
    title: "Midday",
    at: 0.36,
    image: midday,
    text: "Panels supply the home and charge the battery at the same time.",
    panels: "Producing",
    battery: "Charging",
  },
  {
    title: "Dusk",
    at: 0.66,
    image: dusk,
    text: "Solar output falls, and the battery takes over.",
    panels: "Fading",
    battery: "Taking over",
  },
  {
    title: "Night",
    at: 0.95,
    image: night,
    text: "Stored energy runs the essentials chosen when the system was sized.",
    panels: "Resting",
    battery: "Supplying",
  },
];

/** The images line up exactly, so each one fades in over the last.
    Each stage holds briefly before the light moves on. */
const fades = [
  transform([0.1, 0.3], [0, 1]),
  transform([0.42, 0.6], [0, 1]),
  transform([0.72, 0.9], [0, 1]),
];

const sceneLabel = "Aerial view of a two-storey Nigerian home with solar panels along its roof";

const caveat =
  "An illustration of a typical day. Actual backup depends on your loads, system size, weather and site.";

const motionQuery = "(prefers-reduced-motion: reduce)";
const prefersLessMotion = () => window.matchMedia(motionQuery).matches;
const watchMotion = (onChange: () => void) => {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function DayCycle() {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useSyncExternalStore(watchMotion, prefersLessMotion, () => false);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    fades.forEach((fade, i) => {
      const layer = scene.current?.children[i + 1] as HTMLElement | undefined;
      if (layer) layer.style.opacity = String(fade(progress));
    });
    setActive(progress < 0.2 ? 0 : progress < 0.51 ? 1 : progress < 0.81 ? 2 : 3);
  });

  if (reducedMotion) {
    return (
      <section className="bg-ink-deep text-paper">
        <div className="shell section-space">
          <h2 className="max-w-2xl text-title">One home, from first light to night</h2>
          <ol className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2">
            {stages.map((stage) => (
              <li key={stage.title}>
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={stage.image}
                    alt={`${sceneLabel}, at ${stage.title.toLowerCase()}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 text-heading">{stage.title}</h3>
                <p className="mt-1 text-paper/75">{stage.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-paper/65">{caveat}</p>
        </div>
      </section>
    );
  }

  const goTo = (progress: number) => {
    const element = section.current;
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + progress * (element.offsetHeight - window.innerHeight),
      behavior: "smooth",
    });
  };

  return (
    <section ref={section} className="relative h-[400vh] bg-ink-deep text-paper">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-18 xl:block xl:pt-0">
        <div className="shell pb-6 pt-7 xl:absolute xl:inset-x-0 xl:top-28 xl:z-10 xl:p-0 xl:px-[clamp(1.25rem,2.2vw,2.25rem)]">
          <h2 className="text-title xl:max-w-[13ch]">One home, from first light to night</h2>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden xl:absolute xl:inset-0">
          <div ref={scene} role="img" aria-label={sceneLabel} className="absolute inset-0">
            {stages.map((stage, i) => (
              <Image
                key={stage.title}
                src={stage.image}
                alt=""
                fill
                sizes="(min-width: 1280px) 100vw, 110vh"
                style={{ opacity: i === 0 ? 1 : 0 }}
                className="object-cover object-[72%_35%] xl:object-right"
              />
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-linear-to-r from-ink-deep/80 via-ink-deep/45 via-45% to-transparent xl:block" />

          <div className="shell absolute inset-x-0 bottom-4 xl:bottom-24">
            <ol className="flex flex-col items-start gap-2">
              {stages.map((stage, i) => (
                <li
                  key={stage.title}
                  className={`glass overflow-hidden rounded-[1.375rem] transition-[width] ${
                    i === active ? "w-full max-w-90" : "w-32 max-xl:sr-only"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-current={i === active ? "step" : undefined}
                      onClick={() => goTo(stage.at)}
                      className="flex min-h-11 w-full items-center justify-between gap-3 px-4 text-left text-[0.9375rem] focus-visible:-outline-offset-3 max-xl:pointer-events-none"
                    >
                      {stage.title}
                      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3 shrink-0 max-xl:hidden">
                        <path d="M1 8h14" stroke="currentColor" strokeWidth="1.4" />
                        <path
                          d="M8 1v14"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          className={`origin-center transition-transform ${i === active ? "scale-y-0" : ""}`}
                        />
                      </svg>
                    </button>
                  </h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] ${
                      i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      {/* A fixed width stops the words from rewrapping as the pill opens. */}
                      <div className="w-[min(22.5rem,100vw-2.5rem)] px-4 pb-4">
                        <p className="max-xl:min-h-12">{stage.text}</p>
                        <dl className="flex gap-6 pt-3 text-sm">
                          <div className="flex gap-2">
                            <dt className="text-paper/85">Panels</dt>
                            <dd>{stage.panels}</dd>
                          </div>
                          <div className="flex gap-2">
                            <dt className="text-paper/85">Battery</dt>
                            <dd>{stage.battery}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="shell py-4 xl:absolute xl:inset-x-0 xl:bottom-7 xl:py-0">
          <p className="max-w-sm text-[0.8125rem] leading-snug text-paper/75">{caveat}</p>
        </div>
      </div>
    </section>
  );
}
