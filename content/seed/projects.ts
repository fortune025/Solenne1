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
    challenge:
      "The family is out for much of the day and uses most of its electricity after sunset, when panels produce nothing. A generator covers the gap, but it is noisy and has to be started by hand.",
    requirements: [
      "Lights, fans, internet and refrigeration through the evening",
      "Two people able to work from home",
      "Quieter nights, with less reliance on the generator",
    ],
    considerations: [
      {
        title: "Evening demand",
        text: "Storage matters more than panel count here, because most use comes after dark.",
      },
      {
        title: "Air conditioning",
        text: "Left off the backed-up circuits in this design. Including it would need a much larger system.",
      },
      {
        title: "Roof layout",
        text: "Panels stay on the roof face with the least shade from neighbouring buildings.",
      },
    ],
    solution:
      "Panels charge the batteries during the day while running daytime loads. Essential circuits sit on their own board, so heavy appliances can't drain the stored energy by accident.",
    system: [
      { label: "Panels", value: "Single rooftop array" },
      { label: "Inverter", value: "Hybrid, sized for essential circuits" },
      { label: "Storage", value: "Lithium batteries, sized for evening use" },
      { label: "Grid supply", value: "Kept, with automatic changeover" },
    ],
    relatedServices: ["solar-installation", "inverter-and-battery"],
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
    challenge:
      "Power cuts interrupt calls and shared files several times a week. Most demand falls between morning and late afternoon, which overlaps well with solar production.",
    requirements: [
      "Computers, network and lighting without interruption",
      "Cooling for the server cupboard",
      "Work scheduled around office hours",
    ],
    considerations: [
      {
        title: "Daytime use",
        text: "Much of the solar energy can be used as it is produced, which limits the storage needed.",
      },
      {
        title: "Sensitive equipment",
        text: "Changeover time matters for computers and network equipment, so it is checked during commissioning.",
      },
      {
        title: "General cooling",
        text: "Kept on the grid supply, with only the server cupboard on backup.",
      },
    ],
    solution:
      "A flat-roof array supplies the office during the day. A modest battery bank covers outages and the end of the working day.",
    system: [
      { label: "Panels", value: "Tilted flat-roof array" },
      { label: "Inverter", value: "Three-phase hybrid" },
      { label: "Storage", value: "Lithium batteries, sized for outages" },
      { label: "Grid supply", value: "Main supply for general cooling" },
    ],
    relatedServices: ["commercial", "consultation"],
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
    challenge:
      "Everything in the clinic shares one supply, so a waiting-room air conditioner competes with the vaccine fridge when the generator is running.",
    requirements: [
      "Refrigeration, lighting and records kept running",
      "A clear order of priority when stored energy is low",
      "The existing generator kept as a further backup",
    ],
    considerations: [
      {
        title: "Critical loads first",
        text: "The clinic decides which equipment is essential. The electrical design follows that list.",
      },
      {
        title: "More than one backup",
        text: "Solar and batteries don't replace the generator here. They reduce how often it is needed.",
      },
      {
        title: "Safe location",
        text: "Batteries need a ventilated, secure space away from patients.",
      },
    ],
    solution:
      "Essential circuits move to a separate board supported by batteries. The generator can recharge the batteries during a long outage.",
    system: [
      { label: "Panels", value: "Rooftop array" },
      { label: "Inverter", value: "Hybrid with generator input" },
      { label: "Storage", value: "Batteries for essential circuits only" },
      { label: "Generator", value: "Retained as secondary backup" },
    ],
    relatedServices: ["commercial", "inverter-and-battery"],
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
    challenge:
      "The business expects to add packing lines but can't say when. Building for the largest case now would tie up money in capacity it may not use.",
    requirements: [
      "Support for daytime lighting and packing equipment",
      "A layout that can be extended",
      "Little disruption to deliveries",
    ],
    considerations: [
      {
        title: "Structure",
        text: "The roof needs a structural check before any layout is fixed.",
      },
      {
        title: "Motor loads",
        text: "Motors draw extra current when they start, so running power alone isn't enough to size the inverter.",
      },
      {
        title: "Phasing",
        text: "Cable routes and equipment space allow for a second array from the start.",
      },
    ],
    solution:
      "The first phase covers steady daytime loads. Roof space, cable routes and wall space are reserved for a second phase if demand grows.",
    system: [
      { label: "Panels", value: "Pitched-roof array, first of two phases" },
      { label: "Inverter", value: "Three-phase, with space for more units" },
      { label: "Storage", value: "Not included in the first phase" },
      { label: "Grid supply", value: "Main supply outside solar hours" },
    ],
    relatedServices: ["commercial", "maintenance"],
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
    challenge:
      "The owners want dependable lights, fans and refrigeration, and would rather start small than wait until they can afford a full system.",
    requirements: [
      "Lights, fans, television and a refrigerator",
      "A clear path to a larger system",
      "Simple controls",
    ],
    considerations: [
      {
        title: "What comes later",
        text: "The inverter has spare capacity, so future panels and batteries don't mean starting again.",
      },
      {
        title: "Shade",
        text: "A mature tree shades one side of the roof in the afternoon, so panels go on the other.",
      },
      {
        title: "Heavy appliances",
        text: "The iron, water heater and pump stay off the backed-up circuits.",
      },
    ],
    solution:
      "A small array and battery bank cover the essentials. The handover explains which appliances are supported and what to add first.",
    system: [
      { label: "Panels", value: "Small array on the unshaded roof face" },
      { label: "Inverter", value: "Hybrid, with spare capacity" },
      { label: "Storage", value: "Starter battery, expandable" },
      { label: "Grid supply", value: "Kept, with automatic changeover" },
    ],
    relatedServices: ["solar-installation", "consultation"],
  },
];
