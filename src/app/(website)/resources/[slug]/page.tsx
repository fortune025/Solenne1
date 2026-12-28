import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/page/article-body";
import { PageIntro } from "@/components/page/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { quoteHref } from "@/config/site";
import { getArticle, getArticles, getService } from "@/lib/content";

/** Known pages are prebuilt, so only an unlisted address has to wait. */
export const instant = false;

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  return article ? { title: article.title, description: article.summary } : {};
}

export default async function ArticlePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const [service, articles] = await Promise.all([
    getService(article.relatedService),
    getArticles(),
  ]);

  return (
    <>
      <PageIntro
        title={article.title}
        text={article.summary}
        back={{ label: "All guides", href: "/resources" }}
      />
      <div className="shell grid gap-16 border-t border-line pb-24 pt-12 md:pb-36 md:pt-16 lg:grid-cols-[1.5fr_1fr]">
        <article className="min-w-0">
          <ArticleBody blocks={article.body} />
        </article>
        <aside className="space-y-12 lg:sticky lg:top-28 lg:self-start">
          {service && (
            <div className="bg-sand p-7">
              <h2 className="text-heading">{service.title}</h2>
              <p className="mt-3 text-muted">{service.summary}</p>
              <ButtonLink href={`${quoteHref}?type=${service.enquiryType}`} className="mt-6">
                {service.action}
              </ButtonLink>
              <Link href={service.href} className="mt-3 block py-2 underline underline-offset-6">
                About this service
              </Link>
            </div>
          )}
          <div>
            <h2 className="text-muted">More guides</h2>
            <ul className="mt-3 border-b border-line">
              {articles
                .filter((other) => other.slug !== slug)
                .map((other) => (
                  <li key={other.slug} className="border-t border-line">
                    <Link
                      href={`/resources/${other.slug}`}
                      className="block py-4 underline-offset-6 hover:underline"
                    >
                      {other.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
