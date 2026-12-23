import type { ComponentType } from 'react';

export type ProjectAccent = 'violet' | 'mint' | 'cyan' | 'amber' | 'blue';

export interface ProjectMeta {
  slug: string;
  name: string;
  category: string;
  accent: ProjectAccent;
  status: string;
  version?: string;
  updated?: string;
  summary: string;
  image: string;
  imageAlt: string;
  repository: string;
}

export interface ChangeLogEntry {
  date: string;
  text: string;
  project: string;
}

export interface ProjectPageRecord {
  meta: ProjectMeta;
  Component: ComponentType;
}

