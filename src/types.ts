export interface Profile {
  name: string;
  brand: string;
  minecraft: string;
  discord: string;
  email: string;
  github: string;
  positioning: string;
  about: string;
}

export interface ChangeLogEntry {
  date: string;
  text: string;
  project?: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  accent: 'violet' | 'mint' | 'cyan' | 'amber';
  status: string;
  version?: string;
  updated?: string;
  summary: string;
  image: string;
  imageAlt: string;
  description: string;
  repository: string;
  externalName?: string;
  architecture?: string[];
  presets?: { label: string; url: string }[];
  changelog?: ChangeLogEntry[];
  termsText?: string;
  stages?: string[];
  parameters?: { name: string; value: string }[];
  secureMode?: { name: string; value: string }[];
  phases?: { name: string; state: string; detail: string }[];
  experiments?: string[];
  notebooks?: { name: string; url: string }[];
  modules?: { name: string; detail: string }[];
  features?: string[];
  commands?: { platform: string; command: string; aliases: string; permission: string }[];
  requirements?: string[];
}

export interface ToolColumn {
  title: string;
  items: string[];
}

export interface SiteConfig {
  profile: Profile;
  projects: Project[];
  logs: ChangeLogEntry[];
  stack: ToolColumn[];
  focus: { project: string; phase: string }[];
}
