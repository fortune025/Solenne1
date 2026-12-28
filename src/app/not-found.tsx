import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { NotFoundMessage } from "@/components/page/not-found-message";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundMessage />
    </SiteShell>
  );
}
