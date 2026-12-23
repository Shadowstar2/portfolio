import { Link } from 'react-router-dom';
import type { ProjectMeta } from '../types';
const accents = { violet: 'group-hover:border-violet-300/50 group-hover:text-violet-200', mint: 'group-hover:border-emerald-200/50 group-hover:text-emerald-200', cyan: 'group-hover:border-cyan-200/50 group-hover:text-cyan-200', amber: 'group-hover:border-amber-200/50 group-hover:text-amber-200', blue: 'group-hover:border-sky-300/50 group-hover:text-sky-200' };
const textAccent = { violet: 'text-violet-200', mint: 'text-emerald-200', cyan: 'text-cyan-200', amber: 'text-amber-200', blue: 'text-sky-200' };
export default function ProjectCard({ project }: { project: ProjectMeta }) {
  return <Link className={'group overflow-hidden border border-line bg-panel transition-colors ' + (accents[project.accent] || '')} to={'/projects/' + project.slug}>
    <div className="h-40 overflow-hidden border-b border-line bg-[#0e1115] p-2.5 sm:h-44"><img className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]" src={project.image} alt={project.imageAlt} loading="lazy" /></div>
    <div className="p-4"><div className="flex items-baseline justify-between gap-2"><h3 className="text-base font-semibold tracking-tight text-slate-100">{project.name}</h3><span className="font-mono text-xs text-slate-500">↗</span></div>
      <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">{project.summary}</p><div className="mt-3 flex justify-between gap-2 border-t border-line pt-2.5 font-mono text-[9px] uppercase tracking-wide text-slate-500"><span className={textAccent[project.accent]}>{project.category}</span><span>{project.status}{project.version ? ' · ' + project.version : ''}</span></div></div>
  </Link>;
}


