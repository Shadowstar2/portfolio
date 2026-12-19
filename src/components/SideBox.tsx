import type { ReactNode } from 'react';
export default function SideBox({ title, children }: { title: string; children: ReactNode }) {
  return <section className="border border-line p-4"><h2 className="mb-3 font-mono text-[10px] uppercase tracking-wider text-slate-400">{title}</h2><div className="grid gap-2 text-xs text-slate-300">{children}</div></section>;
}


