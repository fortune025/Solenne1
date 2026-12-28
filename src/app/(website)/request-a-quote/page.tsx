import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteAside, QuoteForm } from "@/components/enquiry/quote-form";
import { enquiryConfig, isPreview } from "@/lib/enquiries/config";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Tell us about your home, business or existing solar system, and what you need to keep running.",
};

export default function QuotePage() {
  return (
    <div className="shell min-h-[80svh] pb-24 pt-14 md:pb-36 md:pt-24">
      {/* The form reads ?type= from the address, which is unknown at build time. */}
      <Suspense fallback={<QuoteAside />}>
        <QuoteForm siteKey={enquiryConfig().turnstileSiteKey} preview={isPreview()} />
      </Suspense>
    </div>
  );
}
