import { Scene } from "@/components/art/scene";
import { ButtonLink } from "@/components/ui/button-link";
import { quoteHref } from "@/config/site";

export function ClosingCta() {
  return (
    <section className="shell pb-24 md:pb-36">
      <div className="grid bg-ink text-paper md:grid-cols-2">
        <div className="flex flex-col items-start justify-between gap-14 p-7 md:p-12 lg:p-16">
          <h2 className="max-w-md text-title">Start with what you need to keep running</h2>
          <div>
            <p className="max-w-sm text-paper/80">
              A few details are enough. If you don&rsquo;t know your energy use or system
              size, leave it out and we&rsquo;ll work through it with you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={`${quoteHref}?type=residential`} tone="paper">
                Home solar quote
              </ButtonLink>
              <ButtonLink href={`${quoteHref}?type=commercial`} tone="paper">
                Business assessment
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden md:min-h-130">
          <Scene name="home" stage="night" />
        </div>
      </div>
    </section>
  );
}
