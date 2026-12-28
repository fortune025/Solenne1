import { Suspense } from "react";
import { site } from "@/config/site";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteShell({ children }: { children: React.ReactNode }) {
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
        <SiteHeader />
      </Suspense>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
