import type { Project } from "../../src/lib/content/types";

/** Illustrative projects only. None of these describe real customers. */
export const projects: Project[] = [
  {
    slug: "family-duplex-lagos",
    title: "Evening backup for a family duplex",
    location: "Lagos",
    category: "Residential",
    propertyType: "Four-bedroom duplex",
    summary:
      "Rooftop panels and battery storage planned around lighting, refrigeration and home working.",
    scene: "home",
    isSample: true,
  },
  {
    slug: "professional-office-abuja",
    title: "Working hours covered at a small office",
    location: "Abuja",
    category: "Commercial",
    propertyType: "Two-storey office",
    summary:
      "A system designed around daytime computer, network and cooling loads.",
    scene: "office",
    isSample: true,
  },
  {
    slug: "clinic-storage-ibadan",
    title: "Priority circuits for a private clinic",
    location: "Ibadan",
    category: "Commercial",
    propertyType: "Outpatient clinic",
    summary:
      "Essential circuits separated from general loads and supported by battery storage.",
    scene: "battery",
    isSample: true,
  },
  {
    slug: "warehouse-roof-ogun",
    title: "Solar for a light-industrial roof",
    location: "Ogun State",
    category: "Commercial",
    propertyType: "Warehouse and packing area",
    summary:
      "A phased rooftop layout that leaves space for more capacity later.",
    scene: "warehouse",
    isSample: true,
  },
  {
    slug: "bungalow-enugu",
    title: "A first solar system for a bungalow",
    location: "Enugu",
    category: "Residential",
    propertyType: "Three-bedroom bungalow",
    summary:
      "A modest starting system, with room to add panels and storage as needs change.",
    scene: "home-dusk",
    isSample: true,
  },
];
