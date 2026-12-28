"use client";

import { transform, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import dawn from "../../../public/media/home/dawn.jpg";
import dusk from "../../../public/media/home/dusk.jpg";
import midday from "../../../public/media/home/midday.jpg";
import night from "../../../public/media/home/night.jpg";

const stages = [
  {
    title: "Dawn",
    image: dawn,
    text: "The system wakes with the sun, and the panels begin to produce.",
    panels: "Starting",
    battery: "In reserve",
  },
  {
    title: "Midday",
    image: midday,
    text: "Panels supply the home and charge the battery at the same time.",
    panels: "Producing",
    battery: "Charging",
  },
  {
    title: "Dusk",
    image: dusk,
    text: "Solar output falls, and the battery takes over.",
    panels: "Fading",
    battery: "Taking over",
  },
  {
    title: "Night",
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

  return (
    <section ref={section} className="relative h-[340vh] bg-ink-deep text-paper">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-18 xl:block xl:pt-0">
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
          <div className="absolute inset-y-0 left-0 hidden w-3/5 bg-linear-to-r from-ink-deep/90 via-ink-deep/65 via-45% to-transparent xl:block" />
        </div>

        <div className="shell relative flex flex-col gap-6 py-7 md:max-xl:grid md:max-xl:grid-cols-2 xl:h-full xl:justify-between xl:pb-12 xl:pt-28">
          <h2 className="max-w-[13ch] text-title">One home, from first light to night</h2>

          <div>
            <ol className="max-w-sm">
              {stages.map((stage, i) => (
                <li
                  key={stage.title}
                  className={`border-t py-3 transition-colors xl:py-3.5 ${
                    i === active ? "border-amber" : "border-paper/25 max-xl:sr-only"
                  }`}
                >
                  <h3 className="xl:text-heading">{stage.title}</h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] ${
                      i === active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-1 text-paper/85 max-xl:min-h-13">{stage.text}</p>
                      <dl className="flex gap-6 pt-2 text-sm">
                        <div className="flex gap-2">
                          <dt className="text-paper/65">Panels</dt>
                          <dd>{stage.panels}</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="text-paper/65">Battery</dt>
                          <dd>{stage.battery}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-3 max-w-sm text-[0.8125rem] leading-snug text-paper/70">{caveat}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
