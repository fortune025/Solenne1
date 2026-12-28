export type SceneName = "home" | "home-dusk" | "office" | "warehouse" | "battery";

export type Service = {
  slug: string;
  href: string;
  title: string;
  summary: string;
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
};

export type Faq = { question: string; answer: string };
