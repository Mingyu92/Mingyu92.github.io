import siteData from "@/content/site.json";
import aboutData from "@/content/about.json";
import projectsData from "@/content/projects.json";
import labData from "@/content/lab.json";
import honorsData from "@/content/honors.json";
import knowledgeData from "@/lib/knowledge-data.json";
import type { SiteConfig, KnowledgeChunk, HonorRecord } from "./types";

export const site = siteData as SiteConfig;
export const about = aboutData;
export const projects = projectsData.projects;
export const lab = labData;
export const honors = honorsData as {
  source: string;
  generated: string;
  note: string;
  records: HonorRecord[];
};
export const knowledge = knowledgeData as KnowledgeChunk[];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export type Project = (typeof projects)[number];
