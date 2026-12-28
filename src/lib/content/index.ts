import { articles } from "../../../content/seed/articles";
import { faqs } from "../../../content/seed/faqs";
import { projects } from "../../../content/seed/projects";
import { services } from "../../../content/seed/services";
import type { Article, Faq, Project, Service } from "./types";

/* Pages read content only through these functions, so the source can move
   to Sanity without touching the pages. */
export async function getServices(): Promise<Service[]> {
  return services;
}

export async function getService(slug: string): Promise<Service | undefined> {
  return services.find((service) => service.slug === slug);
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}

export async function getArticles(): Promise<Article[]> {
  return articles;
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return articles.find((article) => article.slug === slug);
}

export async function getFaqs(): Promise<Faq[]> {
  return faqs;
}
