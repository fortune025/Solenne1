import Link from "next/link";
import { Scene } from "@/components/art/scene";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import type { SceneName } from "@/lib/content/types";

type Props = {
  title: string;
  text?: string;
  back?: { label: string; href: string };
  action?: { label: string; href: string };
  scene?: SceneName;
  /** "beside" puts the image next to the title, "below" runs it full width. */
  layout?: "beside" | "below";
  children?: React.ReactNode;
};

export function PageIntro({ title, text, back, action, scene, layout = "below", children }: Props) {
  const copy = (
    <>
      {back && (
        <Link
          href={back.href}
          className="mb-8 inline-flex items-center gap-2.5 py-2 text-muted hover:text-text"
        >
          <Arrow className="size-3.5 rotate-180" />
          {back.label}
        </Link>
      )}
      <h1 className="max-w-[17ch] text-balance text-display">{title}</h1>
      {children}
    </>
  );
  const details = (
    <>
      {text && <p className="max-w-lg text-lg text-muted">{text}</p>}
      {action && (
        <ButtonLink href={action.href} className="mt-7">
          {action.label}
        </ButtonLink>
      )}
    </>
  );

  if (scene && layout === "beside") {
    return (
      <section className="grid lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-12 px-[clamp(1.25rem,2.2vw,2.25rem)] py-12 md:py-16">
          <div>{copy}</div>
          <div>{details}</div>
        </div>
        <div className="relative min-h-90 overflow-hidden bg-sand md:min-h-130">
          <Scene name={scene} />
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="shell grid gap-8 pb-16 pt-14 md:pb-20 md:pt-24 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>{copy}</div>
        <div>{details}</div>
      </div>
      {scene && (
        <div className="relative h-[56svh] min-h-80 overflow-hidden bg-sand">
          <Scene name={scene} />
        </div>
      )}
    </section>
  );
}
