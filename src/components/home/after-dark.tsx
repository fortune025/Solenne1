"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { quoteHref } from "@/config/site";

type Load = {
  id: string;
  name: string;
  /** "day" can usually wait for daylight. "heavy" needs a much larger battery. */
  kind?: "day" | "heavy";
};

const places: Record<
  "home" | "business",
  { label: string; action: string; heavy: string; day: string; loads: Load[] }
> = {
  home: {
    label: "At home",
    action: "Get a quote for this home",
    heavy: "Cooling through the night needs a much larger battery, so it’s often left off the backed-up circuits.",
    day: "Pumping and laundry can usually wait for daylight, when the panels can supply them directly.",
    // These ids match the appliance choices in the quote form.
    loads: [
      { id: "fridge", name: "Fridge or freezer" },
      { id: "lights", name: "Lights and fans" },
      { id: "electronics", name: "TV and internet" },
      { id: "pump", name: "Water pump", kind: "day" },
      { id: "aircon", name: "Air conditioning", kind: "heavy" },
      { id: "laundry", name: "Washing machine", kind: "day" },
    ],
  },
  business: {
    label: "At work",
    action: "Request a business assessment",
    heavy: "Cooling and machinery need a much larger battery after dark, so we’d look closely at when they have to run.",
    day: "",
    loads: [
      { id: "security", name: "Security" },
      { id: "cold", name: "Cold storage" },
      { id: "computers", name: "Computers" },
      { id: "lighting", name: "Lighting" },
      { id: "cooling", name: "Cooling", kind: "heavy" },
      { id: "machinery", name: "Machinery", kind: "heavy" },
    ],
  },
};

const startingChoices = ["fridge", "lights", "electronics", "security", "cold"];

export function AfterDark() {
  const [place, setPlace] = useState<keyof typeof places>("home");
  const [chosen, setChosen] = useState(() => new Set(startingChoices));
  const { loads, action, heavy, day } = places[place];
  const on = loads.filter(({ id }) => chosen.has(id));

  const toggle = (id: string) =>
    setChosen((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  const advice = !on.length
    ? "Choose what matters most to you. It’s the first thing we’d ask."
    : on.some(({ kind }) => kind === "heavy")
      ? heavy
      : on.some(({ kind }) => kind === "day")
        ? day
        : "This is what the battery has to carry until morning, so it’s where sizing starts.";

  const href =
    place === "home"
      ? `${quoteHref}?type=residential${on.length ? `&run=${on.map(({ id }) => id).join(",")}` : ""}`
      : `${quoteHref}?type=commercial`;

  return (
    <section className="bg-ink-deep text-paper">
      <div className="shell section-space">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <h2 className="max-w-[18ch] text-title">When the sun goes down, what should stay on?</h2>
            <p className="mt-3 text-paper/70">Choose as many as you like.</p>
          </div>
          <fieldset className="flex gap-7">
            <legend className="sr-only">Show choices for</legend>
            {(Object.keys(places) as (keyof typeof places)[]).map((key) => (
              <label
                key={key}
                className="flex min-h-11 cursor-pointer items-center border-b border-transparent text-paper/70 transition-colors hover:text-paper has-checked:border-paper has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-paper"
              >
                <input
                  type="radio"
                  name="after-dark"
                  checked={place === key}
                  onChange={() => setPlace(key)}
                  className="sr-only"
                />
                {places[key].label}
              </label>
            ))}
          </fieldset>
        </div>

        <fieldset className="mt-12 md:mt-20">
          <legend className="sr-only">Choose what should stay on after dark</legend>
          <div className="grid gap-x-12 gap-y-1 md:grid-cols-2 md:gap-y-4">
            {loads.map((load) => (
              <label
                key={load.id}
                className="group flex min-h-14 cursor-pointer items-center gap-4 justify-self-start text-[clamp(1.75rem,4.4vw,4rem)] leading-tight text-paper/55 transition-colors hover:text-paper/80 has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-paper md:gap-6"
              >
                <input
                  type="checkbox"
                  checked={chosen.has(load.id)}
                  onChange={() => toggle(load.id)}
                  className="peer sr-only"
                />
                {/* A small lamp: lit when the load stays on. */}
                <span
                  aria-hidden="true"
                  className="size-3.5 shrink-0 rounded-full border border-paper/60 transition-colors peer-checked:border-amber peer-checked:bg-amber md:size-4"
                />
                {load.name}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-12 grid gap-8 md:mt-20 md:grid-cols-2 md:items-start md:gap-x-12">
          <p aria-live="polite" className="max-w-md text-lg md:min-h-[5.25em]">
            {advice}
          </p>
          <div>
            <ButtonLink href={href} tone="paper">
              {action}
            </ButtonLink>
            <p className="mt-5 max-w-sm text-sm text-paper/70">
              A general guide. Your own loads and hours decide the final design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
