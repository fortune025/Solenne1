import { Scene } from "@/components/art/scene";
import { ButtonLink } from "@/components/ui/button-link";
import { quoteHref } from "@/config/site";
import type { SceneName } from "@/lib/content/types";

const defaultLinks = [
  { label: "Home solar quote", href: `${quoteHref}?type=residential` },
  { label: "Business assessment", href: `${quoteHref}?type=commercial` },
];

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
    <section className="shell pb-24 md:pb-36">
      <div className="grid bg-ink text-paper md:grid-cols-2">
        <div className="flex flex-col items-start justify-between gap-14 p-7 md:p-12 lg:p-16">
          <h2 className="max-w-md text-title">{title}</h2>
          <div>
            <p className="max-w-sm text-paper/80">{text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {links.map((link) => (
                <ButtonLink key={link.href} href={link.href} tone="paper">
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden md:min-h-130">
          <Scene name={scene} stage="night" />
        </div>
      </div>
    </section>
  );
}
