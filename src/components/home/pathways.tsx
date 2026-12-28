import Link from "next/link";
import { Scene } from "@/components/art/scene";
import { Arrow } from "@/components/ui/arrow";

const paths = [
  {
    title: "For your home",
    text: "Know which appliances you can run, for how long, and what it takes to get there.",
    action: "Explore home solar",
    href: "/services/residential",
    scene: "bungalow",
  },
  {
    title: "For your business",
    text: "Plan around your operating hours, critical equipment and future growth.",
    action: "Explore business solar",
    href: "/services/commercial",
    scene: "office",
  },
] as const;

/** Two photographs that meet in the middle and run to the edges of the page. */
export function Pathways() {
  return (
    <section aria-label="Choose your path" className="grid md:grid-cols-2">
      {paths.map((path) => (
        <Link
          key={path.href}
          href={path.href}
          className="group relative flex h-[76svh] max-h-200 min-h-115 items-end overflow-hidden bg-ink-deep text-paper focus-visible:-outline-offset-4"
        >
          <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-[1.025]">
            <Scene name={path.scene} sizes="(min-width: 768px) 60vw, 140vw" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink-deep/95 via-ink-deep/65 via-45% to-transparent" />
          <div className="relative grid w-full gap-x-10 gap-y-5 px-[clamp(1.25rem,2.2vw,2.25rem)] pb-9 lg:grid-cols-[1fr_auto] lg:items-end lg:pb-12">
            <div>
              <h2 className="text-title">{path.title}</h2>
              <p className="mt-2 max-w-sm text-paper/85">{path.text}</p>
            </div>
            <p className="flex items-center gap-4">
              <span className="underline-offset-6 group-hover:underline">{path.action}</span>
              <span className="grid size-11 place-items-center rounded-full bg-paper text-ink">
                <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </p>
          </div>
        </Link>
      ))}
    </section>
  );
}
