import type { Metadata } from "next";
import { ArticleBody } from "@/components/page/article-body";
import { PageIntro } from "@/components/page/page-intro";
import { site } from "@/config/site";
import type { ArticleBlock } from "@/lib/content/types";

export const metadata: Metadata = { title: "Privacy policy" };

const body: ArticleBlock[] = [
  { type: "text", text: `${site.name} is a fictional company and this website is a portfolio demonstration. Please don't send sensitive information, or details you would not want used to test an enquiry system.` },
  { type: "heading", text: "What we collect" },
  { type: "text", text: "When you send an enquiry, we collect the details you enter. These may include:" },
  { type: "list", items: ["Your name, email address, phone number and location", "Details about your property, energy use and project", "How you prefer to be contacted, and when you gave consent"] },
  { type: "text", text: "To prevent abuse, we also process a scrambled version of your IP address and use a spam-checking service." },
  { type: "heading", text: "Why we use it" },
  { type: "text", text: "We use your details to receive, confirm and demonstrate the handling of your enquiry. We rely on your consent. We don't sell your details or use them for advertising." },
  { type: "heading", text: "Who processes it" },
  { type: "text", text: "Specialist providers supply our hosting, database, email and spam protection. They may process information outside Nigeria." },
  { type: "heading", text: "How long we keep it" },
  { type: "text", text: "Enquiries sent to this demonstration are intended to be deleted within 90 days." },
  { type: "heading", text: "Your choices" },
  { type: "text", text: "Under Nigerian data protection law you may have the right to see, correct or delete your information, to withdraw consent, and to complain to the Nigeria Data Protection Commission." },
  { type: "text", text: site.contact.email ? `To make a request, email ${site.contact.email}.` : "A contact address for privacy requests will be added before this site is opened to the public." },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy policy" text="What happens to the information you send through this site." />
      <div className="shell border-t border-line pb-24 pt-12 md:pb-36">
        <ArticleBody blocks={body} />
      </div>
    </>
  );
}
