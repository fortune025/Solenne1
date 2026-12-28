export type SceneName = "home" | "home-dusk" | "office" | "warehouse" | "battery" | "bungalow";

/** Used in quote links and, later, by the enquiry form. */
export type EnquiryType =
  | "residential"
  | "commercial"
  | "inverter-battery"
  | "maintenance"
  | "consultation"
  | "other";

export type TitledText = { title: string; text: string };

export type FaqTopic =
  | "Sizing and assessment"
  | "Inverters and batteries"
  | "Installation"
  | "Maintenance and warranties"
  | "Quotations and coverage";

export type Faq = {
  question: string;
  answer: string;
  topic: FaqTopic;
  /** Shown on the homepage. */
  featured?: boolean;
};

export type Service = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  intro: string;
  scene: SceneName;
  scope: string[];
  /** What the customer should know before choosing this service. */
  points: TitledText[];
  /** Useful details for the customer to have ready. */
  prepare: string[];
  enquiryType: EnquiryType;
  action: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: "Residential" | "Commercial";
  propertyType: string;
  summary: string;
  scene: SceneName;
  isSample: boolean;
  challenge: string;
  requirements: string[];
  considerations: TitledText[];
  solution: string;
  system: { label: string; value: string }[];
  relatedServices: string[];
};

export type ArticleBlock =
  | { type: "text"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] };

export type Article = {
  slug: string;
  title: string;
  summary: string;
  body: ArticleBlock[];
  relatedService: string;
};
