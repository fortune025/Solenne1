"use client";

import { transform, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { palette, stageNames, stageStyle } from "@/components/art/house-palette";
import { HouseScene } from "@/components/art/house-scene";
import { Scene } from "@/components/art/scene";

const stages = [
  {
    title: "Dawn",
    text: "The system wakes with the sun, and the panels begin to produce.",
    panels: "Starting",
    battery: "In reserve",
  },
  {
    title: "Midday",
    text: "Panels supply the home and charge the battery at the same time.",
    panels: "Producing",
    battery: "Charging",
  },
  {
    title: "Dusk",
    text: "Solar output falls, and the battery takes over.",
    panels: "Fading",
    battery: "Taking over",
  },
  {
    title: "Night",
    text: "Stored energy runs the essentials chosen when the system was sized.",
    panels: "Resting",
    battery: "Supplying",
  },
];

/** Each stage holds briefly before the light moves on. */
const stops = [0, 0.1, 0.3, 0.42, 0.6, 0.72, 0.9, 1];
const mixers = Object.entries(palette).map(([name, values]) => ({
  name,
  mix: transform(stops, values.flatMap((value) => [value, value])),
}));

const caveat =
  "An illustration of a typical day. Actual backup depends on your loads, system size, weather and site.";

export function DayCycle() {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    for (const { name, mix } of mixers) {
      scene.current?.style.setProperty(name, String(mix(progress)));
    }
    setActive(progress < 0.2 ? 0 : progress < 0.51 ? 1 : progress < 0.81 ? 2 : 3);
  });

  if (reducedMotion) {
    return (
      <section className="bg-ink-deep text-paper">
        <div className="shell section-space">
          <h2 className="max-w-2xl text-title">One home, from first light to night</h2>
          <ol className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2">
            {stages.map((stage, i) => (
              <li key={stage.title}>
                <div className="relative aspect-video overflow-hidden">
                  <Scene name="home" stage={stageNames[i]} />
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
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-18 lg:block lg:pt-0">
        <div
          ref={scene}
          style={stageStyle("dawn")}
          className="relative min-h-0 flex-1 overflow-hidden lg:absolute lg:inset-0"
        >
          <HouseScene className="absolute inset-y-0 right-0 h-full w-[150%] max-w-none lg:w-full" />
          <div className="absolute inset-y-0 left-0 hidden w-3/5 bg-linear-to-r from-ink-deep/85 to-transparent lg:block" />
        </div>

        <div className="shell relative flex flex-col gap-6 py-7 lg:h-full lg:justify-between lg:pb-12 lg:pt-28">
          <h2 className="max-w-[13ch] text-title">One home, from first light to night</h2>

          <div>
            <ol className="max-w-sm">
              {stages.map((stage, i) => (
                <li
                  key={stage.title}
                  className={`border-t py-3 transition-colors lg:py-3.5 ${
                    i === active ? "border-amber" : "border-paper/25 max-lg:sr-only"
                  }`}
                >
                  <h3 className="lg:text-heading">{stage.title}</h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] ${
                      i === active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-1 text-paper/85 max-lg:min-h-13">{stage.text}</p>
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
