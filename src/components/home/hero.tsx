import { Fragment } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { quoteHref, site } from "@/config/site";
import { HeroVideo } from "./hero-video";

export function Hero() {
  return (
    <section className="relative -mt-18 flex h-[calc(100svh-4rem)] min-h-130 items-end overflow-hidden bg-ink-deep md:h-[calc(100svh-2.75rem)] text-paper">
      <HeroVideo />
      <div className="shell relative grid gap-7 pb-12 md:grid-cols-[1.4fr_1fr] md:items-end md:pb-16">
        <h1 className="max-w-[12ch] text-hero">
          {site.tagline.split(" ").map((word, i) => (
            <Fragment key={i}>
              <span className="word-in" style={{ animationDelay: `${150 + i * 90}ms` }}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <div className="md:justify-self-end">
          <p className="max-w-sm text-lg">
            Solar systems for Nigerian homes and businesses, designed around the
            energy you actually use.
          </p>
          <ButtonLink href={quoteHref} tone="paper" className="mt-6">
            Request a quote
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
