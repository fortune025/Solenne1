import type { Service } from "../../src/lib/content/types";

export const services: Service[] = [
  {
    slug: "solar-installation",
    href: "/services/solar-installation",
    title: "Solar installation",
    summary:
      "A complete system, from site assessment and sizing through to testing and handover.",
    intro:
      "We plan the whole system together: panels, inverter, storage, protection and wiring. That way each part suits the others, and the building it goes on.",
    scene: "home",
    scope: [
      "Initial consultation",
      "Site assessment",
      "Energy and load assessment",
      "System sizing and design",
      "Equipment specification",
      "Installation",
      "Testing and commissioning",
      "Customer handover",
    ],
    points: [
      {
        title: "The roof matters as much as the panels",
        text: "Direction, pitch, shade, condition and access all affect what can be installed and how much it produces.",
      },
      {
        title: "Not every circuit needs backup",
        text: "Separating essential circuits from heavy loads can make a system smaller and easier to live with.",
      },
      {
        title: "Room to grow is a design decision",
        text: "If you may add panels or batteries later, tell us early. It can affect the inverter and layout we recommend.",
      },
    ],
    prepare: [
      "The appliances or equipment you want to run",
      "A recent electricity bill or meter reading, if you have one",
      "Photos of your roof and distribution board",
    ],
    enquiryType: "residential",
    action: "Request an installation quote",
  },
  {
    slug: "inverter-and-battery",
    href: "/services/inverter-and-battery",
    title: "Inverter and battery systems",
    summary:
      "Backup sized around what you need to keep running, and for how long.",
    intro:
      "A battery system can carry you through an outage with or without solar panels. The right size depends on two questions: what must stay on, and for how long.",
    scene: "battery",
    scope: [
      "Assessment of backup requirements",
      "Inverter and battery sizing",
      "Equipment integration",
      "Installation and configuration",
      "Testing and handover",
    ],
    points: [
      {
        title: "Power and energy are different limits",
        text: "The inverter limits how much you can run at once. The battery limits how long you can run it.",
      },
      {
        title: "Usable capacity is less than the label",
        text: "Batteries last longer when they aren't fully drained, so we size from usable capacity.",
      },
      {
        title: "Existing equipment may still be useful",
        text: "We check condition and compatibility before suggesting that you replace anything.",
      },
    ],
    prepare: [
      "What you want to keep running during an outage",
      "How long your outages usually last",
      "The make and model of any inverter or batteries you already have",
    ],
    enquiryType: "inverter-battery",
    action: "Request a backup quote",
  },
  {
    slug: "commercial",
    href: "/services/commercial",
    title: "Commercial energy solutions",
    summary:
      "Load analysis, system planning and installation for businesses and institutions.",
    intro:
      "Energy planning for offices, institutions and industrial sites, built around operating hours and critical equipment.",
    scene: "office",
    scope: [
      "Facility and load assessment",
      "Energy usage analysis",
      "System planning and design",
      "Project implementation",
      "Commissioning",
      "Ongoing support",
    ],
    points: [],
    prepare: [],
    enquiryType: "commercial",
    action: "Request a commercial assessment",
  },
  {
    slug: "maintenance",
    href: "/services/maintenance",
    title: "Maintenance and technical support",
    summary:
      "Inspections, fault diagnosis and repairs that help protect system performance.",
    intro:
      "Solar systems have few moving parts, but dust, heat, loose connections and ageing batteries still take a toll. Regular checks can catch problems before they stop the system.",
    scene: "warehouse",
    scope: [
      "Preventive maintenance",
      "System inspections",
      "Fault diagnosis",
      "Repairs",
      "Performance checks",
      "Maintenance agreements, where offered",
    ],
    points: [
      {
        title: "A drop in performance has a cause",
        text: "Dirt, new shade, a failed connection or a tired battery can look the same from inside the building. We test before we recommend.",
      },
      {
        title: "We can look at systems we didn't install",
        text: "We'll need to inspect the system first, and we'll tell you if missing records or parts limit what we can do.",
      },
      {
        title: "Some signs need prompt attention",
        text: "If you notice burning smells, heat, swelling batteries or damaged cables, keep clear and don't open the equipment. If there is smoke or fire, leave and call emergency services.",
      },
    ],
    prepare: [
      "What the system is doing, or has stopped doing",
      "Any error code or warning light",
      "Roughly how old the system is",
    ],
    enquiryType: "maintenance",
    action: "Request maintenance",
  },
  {
    slug: "consultation",
    href: "/services/consultation",
    title: "Energy consultation and assessment",
    summary:
      "A review of your loads and site, with a clear recommendation you can act on.",
    intro:
      "Start here if you're comparing options, planning a building or unsure what size you need. The aim is a recommendation you understand well enough to question.",
    scene: "bungalow",
    scope: [
      "Customer requirements gathering",
      "Appliance and load review",
      "Site assessment",
      "System recommendations",
      "Project scope and quotation preparation",
    ],
    points: [
      {
        title: "Your habits shape the answer",
        text: "Two homes with the same appliances can need different systems, because they use them at different times.",
      },
      {
        title: "Using less can come first",
        text: "Replacing an inefficient appliance or moving a load to daytime may reduce the system you need.",
      },
      {
        title: "You should see the assumptions",
        text: "A recommendation is only useful if you can see the loads, hours and conditions it is based on.",
      },
    ],
    prepare: [
      "Your main reason for considering solar",
      "A list of important appliances or equipment",
      "Any building plans or expected changes",
    ],
    enquiryType: "consultation",
    action: "Book an assessment",
  },
];
