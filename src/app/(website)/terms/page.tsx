import type { Metadata } from "next";
import { ArticleBody } from "@/components/page/article-body";
import { PageIntro } from "@/components/page/page-intro";
import { site } from "@/config/site";
import type { ArticleBlock } from "@/lib/content/types";

export const metadata: Metadata = { title: "Terms" };

const body: ArticleBlock[] = [
  { type: "heading", text: "A demonstration website" },
  { type: "text", text: `${site.name} is a fictional company. This website was created as a portfolio project and doesn't offer real services, products or contracts.` },
  { type: "heading", text: "Sample projects" },
  { type: "text", text: "Projects labelled as samples are illustrations. They don't describe real customers, sites or results." },
  { type: "heading", text: "General information" },
  { type: "text", text: "Guides and answers on this site are general. They are not electrical, structural or financial advice. Ask a qualified professional to assess your property before you buy or install equipment." },
  { type: "heading", text: "Enquiries" },
  { type: "text", text: "Sending an enquiry doesn't create a contract or an obligation to buy. A confirmation message is not a quotation." },
  { type: "heading", text: "Links to other websites" },
  { type: "text", text: "We are not responsible for the content of websites that we link to." },
];

export default function TermsPage() {
  return (
    <>
      <PageIntro title="Terms" text="What this website is, and what it isn't." />
      <div className="shell border-t border-line pb-24 pt-5 md:pb-36">
        <ArticleBody blocks={body} />
      </div>
    </>
  );
}
