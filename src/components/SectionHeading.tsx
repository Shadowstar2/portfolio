import type { ReactNode } from 'react';

export default function SectionHeading({ title, note, action }: { title: string; note?: string; action?: ReactNode }) {
  return <div className="mb-4 flex items-baseline justify-between gap-3"><h2 className="text-lg font-semibold tracking-tight text-slate-100">{title}</h2>{action || <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">{note}</span>}</div>;
}


