/** Single source for the temporary brand name and all company details. */
const name = "Solenne";

/** Vercel provides its public address, without https, when it builds the site. */
const hostedUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL &&
  `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;

export const site = {
  name,
  /** Starts every enquiry reference, such as SOL-7K4M9Q. */
  referencePrefix: "SOL",
  tagline: "Power you can depend on.",
  description:
    "Solar assessment, design, installation and support for homes and businesses in Nigeria.",
  /** Unverified details stay null, and the interface hides them. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
    whatsapp: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },
  /** While false, search engines are asked not to index the site. */
  isLive: process.env.SITE_IS_LIVE === "true",
  url: process.env.NEXT_PUBLIC_SITE_URL || hostedUrl || "http://localhost:3000",
  demoNotice:
    `${name} is a fictional company, created as a portfolio project. Projects shown are samples.`,
};

export const primaryNav = [
  { label: "Homes", href: "/services/residential" },
  { label: "Businesses", href: "/services/commercial" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
];

export const secondaryNav = [
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export const quoteHref = "/request-a-quote";
