import Link from "next/link";
import { Arrow } from "./arrow";

const tones = {
  ink: { pill: "bg-ink text-paper hover:bg-ink-deep", dot: "bg-paper text-ink" },
  paper: { pill: "bg-paper text-ink hover:bg-sand", dot: "bg-ink text-paper" },
};

export function ButtonLink({
  href,
  children,
  tone = "ink",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[0.9375rem] sm:whitespace-nowrap transition-colors ${tones[tone].pill} ${className}`}
    >
      {children}
      <span className={`grid size-8 shrink-0 place-items-center rounded-full ${tones[tone].dot}`}>
        <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
