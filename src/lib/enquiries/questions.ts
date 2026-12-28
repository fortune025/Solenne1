import type { EnquiryType } from "@/lib/content/types";

export type Option = { value: string; label: string };
export type Question = {
  id: string;
  label: string;
  kind: "select" | "radio" | "checkboxes";
  options: Option[];
};

const options = (entries: Record<string, string>): Option[] =>
  Object.entries(entries).map(([value, label]) => ({ value, label }));

const notSure = { "not-sure": "Not sure" };

export const categories: { value: EnquiryType; label: string; hint: string }[] = [
  { value: "residential", label: "Solar for a home", hint: "A new system for a house or flat." },
  { value: "commercial", label: "Solar for a business", hint: "Offices, shops, clinics, schools and industrial sites." },
  { value: "inverter-battery", label: "Inverter and battery backup", hint: "Stored power, with or without panels." },
  { value: "maintenance", label: "Maintenance or repairs", hint: "Help with a system you already have." },
  { value: "consultation", label: "An energy assessment", hint: "Advice before you decide on a system." },
  { value: "other", label: "Something else", hint: "Any other question." },
];

export const customerTypes = options({ home: "A home", business: "A business" });

export const contactMethods = options({ email: "Email", phone: "Phone call", whatsapp: "WhatsApp" });

export const timelines = options({
  soon: "As soon as possible",
  "1-3-months": "In 1 to 3 months",
  "3-6-months": "In 3 to 6 months",
  later: "Later than 6 months",
  "not-sure": "I'm only exploring",
});

export const states = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja", "Gombe", "Imo",
  "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa",
  "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe",
  "Zamfara",
];

const powerSetup: Question = {
  id: "powerSetup",
  label: "What powers the property now?",
  kind: "select",
  options: options({
    grid: "Grid supply only",
    "grid-generator": "Grid supply and a generator",
    generator: "Generator only",
    inverter: "Inverter and batteries",
    solar: "An existing solar system",
    none: "No supply yet",
    ...notSure,
  }),
};

const backupDuration: Question = {
  id: "backupDuration",
  label: "How long should backup last?",
  kind: "select",
  options: options({
    "under-4": "Up to 4 hours",
    "4-8": "4 to 8 hours",
    overnight: "Through the night",
    "24-plus": "A full day or longer",
    ...notSure,
  }),
};

const consumption = (home: boolean): Question => ({
  id: "consumption",
  label: "Monthly electricity use",
  kind: "select",
  options: options(
    home
      ? {
          "under-150": "Under 150 kWh",
          "150-300": "150 to 300 kWh",
          "300-600": "300 to 600 kWh",
          "over-600": "Over 600 kWh",
          ...notSure,
        }
      : {
          "under-1000": "Under 1,000 kWh",
          "1000-5000": "1,000 to 5,000 kWh",
          "5000-20000": "5,000 to 20,000 kWh",
          "over-20000": "Over 20,000 kWh",
          ...notSure,
        },
  ),
});

/** The optional questions for each category. The form, validation and emails all read this. */
export const questions: Record<EnquiryType, Question[]> = {
  residential: [
    {
      id: "propertyType",
      label: "Type of property",
      kind: "select",
      options: options({
        bungalow: "Bungalow",
        duplex: "Duplex",
        detached: "Other detached house",
        terrace: "Terrace",
        flat: "Flat or apartment",
        other: "Something else",
      }),
    },
    {
      id: "bedrooms",
      label: "Bedrooms",
      kind: "select",
      options: options({ "1-2": "1 or 2", "3": "3", "4": "4", "5-plus": "5 or more" }),
    },
    powerSetup,
    consumption(true),
    {
      id: "appliances",
      label: "What do you want to run?",
      kind: "checkboxes",
      options: options({
        lights: "Lights and fans",
        electronics: "TV and internet",
        fridge: "Fridge or freezer",
        aircon: "Air conditioning",
        pump: "Water pump",
        laundry: "Washing machine",
        heating: "Water heater or iron",
        cooking: "Electric cooker",
        medical: "Medical equipment",
      }),
    },
    backupDuration,
  ],
  commercial: [
    {
      id: "industry",
      label: "Industry",
      kind: "select",
      options: options({
        services: "Professional services",
        retail: "Retail",
        hospitality: "Hotels and hospitality",
        healthcare: "Healthcare",
        education: "Education",
        manufacturing: "Manufacturing",
        agriculture: "Agriculture",
        logistics: "Storage and logistics",
        other: "Something else",
      }),
    },
    {
      id: "facilityType",
      label: "Type of site",
      kind: "select",
      options: options({
        office: "Office",
        shop: "Shop or shopping centre",
        hotel: "Hotel",
        clinic: "Clinic or hospital",
        school: "School or campus",
        factory: "Factory",
        warehouse: "Warehouse",
        multiple: "Several sites",
        other: "Something else",
      }),
    },
    powerSetup,
    consumption(false),
  ],
  "inverter-battery": [
    powerSetup,
    {
      id: "priorities",
      label: "What must stay on?",
      kind: "checkboxes",
      options: options({
        lights: "Lights and fans",
        electronics: "Computers and internet",
        fridge: "Refrigeration",
        aircon: "Air conditioning",
        pump: "Water pump",
        security: "Security systems",
        medical: "Medical equipment",
        machinery: "Machinery",
      }),
    },
    backupDuration,
  ],
  maintenance: [
    {
      id: "systemType",
      label: "What system do you have?",
      kind: "select",
      options: options({
        "solar-battery": "Solar panels with batteries",
        solar: "Solar panels without batteries",
        inverter: "Inverter and batteries only",
        ...notSure,
      }),
    },
    {
      id: "systemAge",
      label: "How old is it?",
      kind: "select",
      options: options({
        "under-1": "Under 1 year",
        "1-3": "1 to 3 years",
        "3-7": "3 to 7 years",
        "over-7": "Over 7 years",
        ...notSure,
      }),
    },
    {
      id: "working",
      label: "Is it working now?",
      kind: "radio",
      options: options({ yes: "Yes", partly: "Partly", no: "No", ...notSure }),
    },
  ],
  consultation: [
    {
      id: "goal",
      label: "What would you most like to work out?",
      kind: "select",
      options: options({
        suitability: "Whether solar suits the property",
        size: "What size of system is needed",
        cost: "How to reduce energy costs",
        backup: "How to stay on during outages",
        existing: "How to improve an existing system",
        ...notSure,
      }),
    },
  ],
  other: [],
};

export const messageLabels: Record<EnquiryType, string> = {
  residential: "Anything else we should know?",
  commercial: "What does the project need to do?",
  "inverter-battery": "Anything else we should know?",
  maintenance: "What have you noticed?",
  consultation: "Tell us more about your plans",
  other: "How can we help?",
};

/** Residential and commercial enquiries already say who the customer is. */
export const asksCustomerType = (category: EnquiryType) =>
  category !== "residential" && category !== "commercial";

export const labelFor = (list: Option[], value: string) =>
  list.find((option) => option.value === value)?.label ?? value;

export const isCategory = (value: unknown): value is EnquiryType =>
  categories.some((category) => category.value === value);
