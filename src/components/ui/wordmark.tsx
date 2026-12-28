import { site } from "@/config/site";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`text-[1.375rem] uppercase leading-none tracking-[0.09em] [font-variation-settings:'FLAR'_100] ${className}`}
    >
      {site.name}
    </span>
  );
}
