import { Suspense } from "react";
import { site } from "@/config/site";
import { getArticles, getServices } from "@/lib/content";
import { SiteFooter } from "./site-footer";
import { SiteHeader, type NavMenus } from "./site-header";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [services, articles] = await Promise.all([getServices(), getArticles()]);
  const menus: NavMenus = {
    "/services": [
      { label: "All services", href: "/services" },
      ...services.map(({ title, href }) => ({ label: title, href })),
    ],
    "/resources": [
      { label: "All guides", href: "/resources" },
      ...articles.map(({ title, slug }) => ({ label: title, href: `/resources/${slug}` })),
      { label: "Common questions", href: "/faq" },
    ],
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <p className="bg-ink px-5 py-3 text-center text-sm text-paper">{site.demoNotice}</p>
      {/* The header reads the current path, which is unknown at build time
          for content added after the last deployment. */}
      <Suspense fallback={<div className="h-18" />}>
        <SiteHeader menus={menus} />
      </Suspense>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
