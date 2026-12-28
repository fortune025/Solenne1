import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/enquiry/contact-form";
import { PageIntro } from "@/components/page/page-intro";
import { Arrow } from "@/components/ui/arrow";
import { quoteHref, site } from "@/config/site";
import { enquiryConfig, isPreview } from "@/lib/enquiries/config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} about home solar, commercial projects, maintenance or an energy assessment.`,
};

const routes = [
  { title: "Solar for a home", text: "Quotes for new systems and backup.", type: "residential" },
  { title: "Solar for a business", text: "Assessments and project consultations.", type: "commercial" },
  { title: "Help with an existing system", text: "Inspections, faults and maintenance.", type: "maintenance" },
];

export default function ContactPage() {
  const { address, phone, email, whatsapp, hours } = site.contact;
  const details = [
    phone && { label: "Phone", value: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}` },
    whatsapp && {
      label: "WhatsApp",
      value: whatsapp,
      href: `https://wa.me/${whatsapp.replace(/\D/g, "")}`,
    },
    email && { label: "Email", value: email, href: `mailto:${email}` },
    address && { label: "Office", value: address },
    hours && { label: "Hours", value: hours },
  ].filter((detail) => detail !== null && detail !== "");

  return (
    <>
      <PageIntro
        title="What can we help you with?"
        text="Choose the closest match for a quote, or send us a message below."
      />
      <ul className="shell pb-24 md:pb-36">
        {routes.map((route) => (
          <li key={route.type} className="border-t border-line last:border-b">
            <Link
              href={`${quoteHref}?type=${route.type}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1.5 py-8 md:grid-cols-[1fr_1fr_auto] md:py-10"
            >
              <h2 className="text-title transition-transform md:group-hover:translate-x-3">
                {route.title}
              </h2>
              <p className="text-muted max-md:order-last">{route.text}</p>
              <Arrow className="size-5" />
            </Link>
          </li>
        ))}
      </ul>
      <section className="shell pb-24 md:pb-36">
        <ContactForm siteKey={enquiryConfig().turnstileSiteKey} preview={isPreview()} />
      </section>
      {details.length > 0 && (
        <section className="bg-sand">
          <div className="shell section-space grid gap-10 lg:grid-cols-2">
            <h2 className="text-title">Contact us directly</h2>
            <dl className="grid gap-8 sm:grid-cols-2">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-muted">{detail.label}</dt>
                  <dd className="mt-1 text-lg">
                    {"href" in detail ? (
                      <a href={detail.href} className="underline underline-offset-6">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}
    </>
  );
}
