import type { Article } from "../../src/lib/content/types";

export const articles: Article[] = [
  {
    slug: "how-solar-systems-work",
    title: "How a solar system powers a building",
    summary:
      "What the panels, inverter and batteries each do, and what changes when the sun goes down.",
    relatedService: "solar-installation",
    body: [
      {
        type: "text",
        text: "A solar system has a few main parts, and each has one job. Once you know the jobs, quotations become much easier to compare.",
      },
      { type: "heading", text: "Panels produce" },
      {
        type: "text",
        text: "Panels turn daylight into direct current, or DC. They produce most in strong, direct sun, less under cloud, and nothing at night. Shade, dirt and high temperatures all reduce output.",
      },
      { type: "heading", text: "The inverter converts and directs" },
      {
        type: "text",
        text: "Most appliances use alternating current, or AC. The inverter makes that conversion. A hybrid inverter also manages the flow between panels, batteries, the grid and your appliances.",
      },
      { type: "heading", text: "Batteries store" },
      {
        type: "text",
        text: "When panels produce more than you are using, the extra can charge the batteries. After dark or during an outage, the batteries supply the circuits connected to them until they reach their lower limit.",
      },
      { type: "heading", text: "Protection keeps it safe" },
      {
        type: "text",
        text: "Breakers, surge protection, isolators and earthing are easy to overlook in a quotation because they don't add capacity. They are part of a complete system, so ask where they appear.",
      },
      { type: "heading", text: "Three common arrangements" },
      {
        type: "table",
        caption: "How common system types behave",
        head: ["Type", "Uses the grid", "Works in an outage"],
        rows: [
          ["Grid-tied", "Yes", "Usually not, without backup"],
          ["Hybrid", "Yes", "Yes, for backed-up circuits"],
          ["Off-grid", "No", "Doesn't depend on the grid"],
        ],
      },
    ],
  },
  {
    slug: "understand-your-electricity-use",
    title: "Work out how much electricity you use",
    summary:
      "A simple way to estimate daily energy use from the appliances you already have.",
    relatedService: "consultation",
    body: [
      {
        type: "text",
        text: "System sizing starts with two figures: how much power you use at once, and how much energy you use over a day. You can estimate both with a pen and a few appliance labels.",
      },
      { type: "heading", text: "Power is the rate, energy is the total" },
      {
        type: "text",
        text: "Power is measured in watts (W). Energy is power multiplied by time, measured in watt-hours (Wh). A 60 W fan running for 10 hours uses 600 Wh. One thousand watt-hours is one kilowatt-hour (kWh), the unit on most electricity bills.",
      },
      { type: "heading", text: "A worked example" },
      {
        type: "table",
        caption: "Example only. Check the labels on your own appliances.",
        head: ["Appliance", "Power", "Hours a day", "Energy a day"],
        rows: [
          ["8 LED bulbs", "80 W", "6", "480 Wh"],
          ["3 fans", "180 W", "10", "1,800 Wh"],
          ["Television", "100 W", "5", "500 Wh"],
          ["Refrigerator", "150 W", "8*", "1,200 Wh"],
          ["Total", "510 W", "", "3,980 Wh, or about 4 kWh"],
        ],
      },
      {
        type: "text",
        text: "* A refrigerator is plugged in all day, but its compressor switches on and off. This example assumes about eight hours of running time.",
      },
      { type: "heading", text: "What the total leaves out" },
      {
        type: "list",
        items: [
          "Motors and compressors draw more power for a moment when they start.",
          "Some energy is lost in the inverter, batteries and wiring.",
          "Use changes with the weather, the season and who is at home.",
        ],
      },
      {
        type: "text",
        text: "For these reasons a system shouldn't be sized to the exact total. Treat your estimate as a good starting point for an assessment.",
      },
    ],
  },
  {
    slug: "questions-before-installing-solar",
    title: "Questions to ask before you install solar",
    summary:
      "Use these to compare proposals on more than price, whichever company you choose.",
    relatedService: "consultation",
    body: [
      {
        type: "text",
        text: "Two quotations can look alike and describe very different systems. These questions bring out the differences before you commit.",
      },
      { type: "heading", text: "About the design" },
      {
        type: "list",
        items: [
          "Which appliances and hours of use is this size based on?",
          "What can I not run on it?",
          "How long should the batteries support those loads?",
          "What happens in a week of poor weather?",
        ],
      },
      { type: "heading", text: "About the equipment" },
      {
        type: "list",
        items: [
          "What are the exact makes, models and quantities?",
          "How much of the battery capacity is usable?",
          "Are protection, earthing and mounting included?",
          "Can I add panels or batteries later?",
        ],
      },
      { type: "heading", text: "About the work" },
      {
        type: "list",
        items: [
          "Who will do the installation, and what are their qualifications?",
          "Who checks the roof before work starts?",
          "How will the system be tested before handover?",
          "What documents will I receive?",
        ],
      },
      { type: "heading", text: "About afterwards" },
      {
        type: "list",
        items: [
          "What does each warranty cover, and who handles a claim?",
          "What maintenance is needed, and what does it cost?",
          "Who do I contact if something stops working?",
        ],
      },
      {
        type: "text",
        text: "Clear written answers are a good sign. If an answer is vague, ask for it in the proposal.",
      },
    ],
  },
];
