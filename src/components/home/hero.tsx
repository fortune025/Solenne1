import { stageStyle } from "@/components/art/house-palette";
import { HouseScene } from "@/components/art/house-scene";
import { ButtonLink } from "@/components/ui/button-link";
import { quoteHref, site } from "@/config/site";

export function Hero() {
  return (
    <section className="relative -mt-18 flex h-[calc(100svh-4rem)] min-h-130 items-end overflow-hidden bg-ink-deep md:h-[calc(100svh-2.75rem)] text-paper">
      <div className="absolute inset-0" style={stageStyle("dusk")}>
        <HouseScene className="absolute inset-y-0 right-0 h-full w-full max-w-none max-md:w-[185%]" />
      </div>
      {/* Keeps the headline and navigation readable over any footage. */}
      <div className="absolute inset-0 bg-linear-to-b from-ink-deep/70 via-ink-deep/10 via-35% to-ink-deep/90" />
      <div className="shell relative grid gap-7 pb-12 md:grid-cols-[1.4fr_1fr] md:items-end md:pb-16">
        <h1 className="max-w-[12ch] text-display">{site.tagline}</h1>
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
