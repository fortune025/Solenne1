import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import type { Service } from "@/lib/content/types";

export function ServicesList({ services }: { services: Service[] }) {
  return (
    <section className="shell section-space">
      <h2 className="max-w-xl text-title">Everything from the first load check to long-term care</h2>
      <ul className="mt-12 border-b border-line md:mt-20">
        {services.map((service) => (
          <li key={service.slug} className="border-t border-line">
            <Link
              href={service.href}
              className="group grid gap-x-8 gap-y-2 py-7 transition-colors hover:text-ink md:grid-cols-[1.1fr_1fr_auto] md:items-center md:py-9"
            >
              <h3 className="text-heading transition-transform md:group-hover:translate-x-3">
                {service.title}
              </h3>
              <p className="max-w-lg text-muted">{service.summary}</p>
              <Arrow className="hidden size-5 md:block" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
