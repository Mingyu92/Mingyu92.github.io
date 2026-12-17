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

export type LabLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type LabImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type LabSkill = {
  name: string;
  desc: string;
  role?: "功能型" | "辅助型";
};

export type LabComparison = {
  badge: string;
  title: string;
  beforeLabel: string;
  before: string[];
  afterLabel: string;
  after: string[];
};

export type LabWorkflow = {
  title: string;
  steps: { label: string; text: string }[];
  note?: string;
};

export type LabItem = {
  id: string;
  title: string;
  kind: string;
  kindKey: "ai" | "assisted" | "skill";
  oneLine: string;
  homeLine?: string;
  need?: string;
  func?: string;
  effect?: string;
  tags: string[];
  status: string;
  links?: LabLink[];
  image?: LabImage;
  skills?: LabSkill[];
  skillRoleSummary?: string;
  comparison?: LabComparison;
  workflow?: LabWorkflow;
};

export type LabKindLegend = { kindKey: string; label: string; desc: string };

export type LabDimension = {
  id: string;
  no: string;
  en: string;
  label: string;
  navLabel?: string;
  summary: string;
  stat?: { value: string; label: string };
  note?: string;
  kindLegend?: LabKindLegend[];
  items: LabItem[];
};

export type LabData = {
  intro: string;
  heroNote: string;
  dimensions: LabDimension[];
};

export type LabCase = LabItem & {
  no: string;
  category: string;
  categoryLabel: string;
  homeLine: string;
  year: string;
};
