import { Scene } from "@/components/art/scene";
import { ButtonLink } from "@/components/ui/button-link";
import { quoteHref } from "@/config/site";
import type { SceneName } from "@/lib/content/types";

const defaultLinks = [
  { label: "Home solar quote", href: `${quoteHref}?type=residential` },
  { label: "Business assessment", href: `${quoteHref}?type=commercial` },
];

/** Runs edge to edge and fades into the footer, which shares its colour. */
export function ClosingCta({
  title = "Start with what you need to keep running",
  text = "A few details are enough. If you don’t know your energy use or system size, leave it out and we’ll work through it with you.",
  links = defaultLinks,
  scene = "home",
}: {
  title?: string;
  text?: string;
  links?: { label: string; href: string }[];
  scene?: SceneName;
}) {
  return (
    <section className="relative flex flex-col overflow-hidden bg-ink-deep text-paper lg:min-h-[min(92svh,56rem)] lg:justify-end">
      <div className="relative h-[52svh] min-h-80 lg:absolute lg:inset-0 lg:h-auto">
        <Scene name={scene} atNight />
        <div className="absolute inset-0 hidden bg-linear-to-r from-ink-deep/85 via-ink-deep/40 via-40% to-transparent lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink-deep to-transparent" />
      </div>
      <div className="shell relative pb-16 max-lg:-mt-10 lg:pb-24 lg:pt-32">
        <h2 className="max-w-[15ch] text-display">{title}</h2>
        <p className="mt-6 max-w-md text-lg text-paper/85">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map((link) => (
            <ButtonLink key={link.href} href={link.href} tone="paper">
              {link.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  );
}
