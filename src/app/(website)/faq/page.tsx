import type { Metadata } from "next";
import { ClosingCta } from "@/components/home/closing-cta";
import { FaqItems } from "@/components/home/faq-list";
import { PageIntro } from "@/components/page/page-intro";
import { quoteHref } from "@/config/site";
import { getFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Questions and answers",
  description: "Answers about solar sizing, batteries, installation, maintenance, warranties and quotations.",
};

export default async function FaqPage() {
  const faqs = await getFaqs();
  const topics = [...new Set(faqs.map((faq) => faq.topic))];
  return (
    <>
      <PageIntro
        title="Straight answers about solar"
        text="Some answers depend on your building. Where they do, we say what they depend on."
      />
      <div className="shell space-y-20 pb-24 md:space-y-28 md:pb-36">
        {topics.map((topic) => (
          <section key={topic} className="grid gap-8 lg:grid-cols-2">
            <h2 className="text-title">{topic}</h2>
            <FaqItems faqs={faqs.filter((faq) => faq.topic === topic)} group="faq" />
          </section>
        ))}
      </div>
      <ClosingCta
        title="Still not sure?"
        text="Ask us directly. An assessment can settle the questions a web page can't."
        links={[{ label: "Book an assessment", href: `${quoteHref}?type=consultation` }]}
      />
    </>
  );
}
