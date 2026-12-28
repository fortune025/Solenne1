import { faqs } from "../../../content/seed/faqs";
import { projects } from "../../../content/seed/projects";
import { services } from "../../../content/seed/services";
import type { Faq, Project, Service } from "./types";

/* Pages read content only through these functions, so the source can move
   to Sanity without touching the pages. */
export async function getServices(): Promise<Service[]> {
  return services;
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getFaqs(): Promise<Faq[]> {
  return faqs;
}
