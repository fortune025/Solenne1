import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page/page-intro";
import { Arrow } from "@/components/ui/arrow";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources",
  description: "Plain guides to solar systems, electricity use and comparing proposals.",
};

export default async function ResourcesPage() {
  const articles = await getArticles();
  return (
    <>
      <PageIntro
        title="Understand solar before you buy it"
        text="Short guides to help you ask better questions, whichever company you choose."
      />
      {articles.length === 0 ? (
        <p className="shell pb-24 text-lg text-muted">No guides have been published yet.</p>
      ) : (
        <ul className="shell pb-24 md:pb-36">
          {articles.map((article) => (
            <li key={article.slug} className="border-t border-line last:border-b">
              <Link
                href={`/resources/${article.slug}`}
                className="group grid gap-x-12 gap-y-4 py-10 md:grid-cols-[1.3fr_1fr_auto] md:py-14"
              >
                <h2 className="max-w-lg text-title transition-transform md:group-hover:translate-x-3">
                  {article.title}
                </h2>
                <p className="max-w-md text-muted">{article.summary}</p>
                <Arrow className="hidden size-5 md:mt-2 md:block" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
