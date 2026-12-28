import type { Service } from "../../src/lib/content/types";

export const services: Service[] = [
  {
    slug: "solar-installation",
    href: "/services/solar-installation",
    title: "Solar installation",
    summary:
      "A complete system, from site assessment and sizing through to testing and handover.",
  },
  {
    slug: "inverter-and-battery",
    href: "/services/inverter-and-battery",
    title: "Inverter and battery systems",
    summary:
      "Backup sized around what you need to keep running, and for how long.",
  },
  {
    slug: "commercial",
    href: "/services/commercial",
    title: "Commercial energy solutions",
    summary:
      "Load analysis, system planning and installation for businesses and institutions.",
  },
  {
    slug: "maintenance",
    href: "/services/maintenance",
    title: "Maintenance and technical support",
    summary:
      "Inspections, fault diagnosis and repairs that help protect system performance.",
  },
  {
    slug: "consultation",
    href: "/services/consultation",
    title: "Energy consultation and assessment",
    summary:
      "A review of your loads and site, with a clear recommendation you can act on.",
  },
];
