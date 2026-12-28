"use client";

import Link from "next/link";
import { useState } from "react";
import { Scene } from "@/components/art/scene";
import type { Service } from "@/lib/content/types";

/** Pointing at a service shows its picture. Small screens get a thumbnail each. */
export function ServicesList({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  return (
    <section className="shell section-space">
      <h2 className="max-w-2xl text-title">Everything from the first load check to long-term care</h2>
      <div className="mt-10 grid gap-x-16 lg:mt-16 lg:grid-cols-[1fr_1.15fr]">
        <ul className="space-y-8 lg:space-y-0">
          {services.map((service, i) => (
            <li key={service.slug}>
              <Link
                href={service.href}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex gap-5 lg:block lg:py-5"
              >
                <span className="relative size-22 shrink-0 overflow-hidden bg-sand lg:hidden">
                  <Scene name={service.scene} sizes="180px" />
                </span>
                <span className="block">
                  <span
                    className={`block text-heading transition-colors lg:text-title ${
                      i === active ? "" : "lg:text-muted"
                    }`}
                  >
                    {service.title}
                  </span>
                  <span className="mt-1.5 block max-w-md text-muted">{service.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="relative min-h-150 overflow-hidden bg-sand max-lg:hidden">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className={`absolute inset-0 transition-opacity ${i === active ? "" : "opacity-0"}`}
            >
              <Scene name={service.scene} sizes="75vw" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
