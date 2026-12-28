import Link from "next/link";
import { Wordmark } from "@/components/ui/wordmark";
import { site } from "@/config/site";
import { getServices } from "@/lib/content";

export async function SiteFooter() {
  const services = await getServices();
  const { email, phone, address, hours } = site.contact;
  const details = [address, phone, email, hours].filter((d): d is string => Boolean(d));

  const columns = [
    {
      title: "Solutions",
      links: [
        { label: "Homes", href: "/services/residential" },
        { label: "Businesses", href: "/services/commercial" },
        { label: "Sample projects", href: "/projects" },
        { label: "Request a quote", href: "/request-a-quote" },
      ],
    },
    {
      title: "Services",
      links: services.map((s) => ({ label: s.title, href: s.href })),
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Resources", href: "/resources" },
        { label: "Questions", href: "/faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy policy", href: "/privacy-policy" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ];

  return (
    <footer className="bg-ink-deep text-paper">
      <div className="shell grid gap-14 pb-10 pt-20 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Wordmark className="text-[2rem]" />
          <p className="mt-5 max-w-xs text-paper/70">{site.description}</p>
          {details.length > 0 && (
            <address className="mt-6 not-italic text-paper/70">
              {details.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
            </address>
          )}
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-[0.9375rem] text-paper/60">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-1.5 text-[0.9375rem] underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <p className="shell border-t border-paper/15 py-6 text-sm text-paper/60">
        {site.demoNotice}
      </p>
    </footer>
  );
}
