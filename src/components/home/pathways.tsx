import Link from "next/link";
import { Scene } from "@/components/art/scene";
import { Arrow } from "@/components/ui/arrow";

const paths = [
  {
    title: "For your home",
    text: "Know which appliances you can run, for how long, and what it takes to get there.",
    action: "Explore home solar",
    href: "/services/residential",
    scene: "home",
  },
  {
    title: "For your business",
    text: "Plan around your operating hours, critical equipment and future growth.",
    action: "Explore business solar",
    href: "/services/commercial",
    scene: "office",
  },
] as const;

export function Pathways() {
  return (
    <section aria-label="Choose your path" className="shell grid gap-x-5 gap-y-14 pb-24 md:grid-cols-2 md:pb-36">
      {paths.map((path) => (
        <Link key={path.href} href={path.href} className="group block">
          <div className="relative aspect-4/3 overflow-hidden bg-sand">
            <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-[1.03]">
              <Scene name={path.scene} />
            </div>
          </div>
          <h2 className="mt-6 text-title">{path.title}</h2>
          <p className="mt-3 max-w-md text-muted">{path.text}</p>
          <p className="mt-5 flex items-center gap-3">
            <span className="underline decoration-1 underline-offset-6">{path.action}</span>
            <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
          </p>
        </Link>
      ))}
    </section>
  );
}
