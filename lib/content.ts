import siteData from "@/content/site.json";
import aboutData from "@/content/about.json";
import projectsData from "@/content/projects.json";
import labData from "@/content/lab.json";
import honorsData from "@/content/honors.json";
import knowledgeData from "@/lib/knowledge-data.json";
import type { SiteConfig, KnowledgeChunk, HonorRecord, LabData, LabCase } from "./types";

export const site = siteData as SiteConfig;
export const about = aboutData;
export const projects = projectsData.projects;

const rawLab = labData as unknown as LabData;
const labCases: LabCase[] = [];
rawLab.dimensions.forEach((dim) => {
  dim.items.forEach((item) => {
    labCases.push({
      ...item,
      no: String(labCases.length + 1).padStart(2, "0"),
      category: dim.id,
      categoryLabel: dim.label,
      homeLine: item.homeLine ?? item.oneLine,
      year: "2026",
    });
  });
});

export const lab: LabData & { cases: LabCase[] } = { ...rawLab, cases: labCases };
export const honors = honorsData as {
  source: string;
  generated: string;
  note: string;
  records: HonorRecord[];
  rankings?: { id: string; title: string; detail: string; meta: string; issuer: string }[];
  representative?: string[];
};
export const knowledge = knowledgeData as KnowledgeChunk[];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export type Project = (typeof projects)[number];
