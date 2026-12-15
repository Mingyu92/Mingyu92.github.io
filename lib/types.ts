export type SiteContact = {
  email: string;
  phone: string;
  wechat: string;
};

export type SiteConfig = {
  name: string;
  nameLatin: string;
  role: string;
  tagline: string;
  subline: string;
  focus: string[];
  status: string;
  availability: string;
  location: string;
  contact: SiteContact;
  resume: { pdf: string; updated: string; note: string };
  links: { label: string; url: string; note?: string }[];
  marquee: string[];
  nav: { href: string; label: string; cn: string }[];
};

export type KnowledgeChunk = {
  id: string;
  title: string;
  tags: string[];
  type: string;
  href: string;
  weight: number;
  body: string;
  source: string;
};

export type HonorRecord = {
  id: string;
  title: string;
  date: string;
  issuer: string;
  category: "competition" | "research" | "scholarship" | "certificate" | "other";
  level: string;
  rank: number;
  images: string[];
};

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type SourceCard = {
  id: string;
  title: string;
  type: string;
  href: string;
  score: number;
};

export type MatchResult = {
  demo: boolean;
  score: number;
  verdict: string;
  dimensions: { name: string; score: number; evidence: string }[];
  strengths: { point: string; evidence: string }[];
  gaps: { point: string; suggestion: string }[];
  questions: string[];
};
