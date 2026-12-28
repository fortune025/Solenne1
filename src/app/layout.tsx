import type { Metadata } from "next";
import { Commissioner } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["latin"],
  axes: ["FLAR"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Solar for homes and businesses in Nigeria`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  robots: site.isLive ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${commissioner.variable} antialiased`}>
      <body className="font-sans text-base">{children}</body>
    </html>
  );
}
