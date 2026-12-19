import type { ReactNode } from 'react';

export default function PageHeading({ crumb, title, children }: { crumb: string; title: string; children?: ReactNode }) {
  return <div className="pb-7 pt-11"><div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-slate-500">{crumb}</div><h1 className="text-4xl font-semibold tracking-[-.065em] text-slate-100 sm:text-5xl">{title}</h1>{children && <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">{children}</p>}</div>;
}


