import { Link, useParams } from 'react-router-dom';
import PageHeading from '../components/PageHeading';
import { projectPages } from './projects/index';

export default function ProjectDetail() {
  const { slug } = useParams();
  const projectPage = projectPages.find(({ meta }) => meta.slug === slug);
  if (!projectPage) {
    return <PageHeading crumb="404 / Project not found" title="That project isn't in this index."><Link className="text-slate-100 underline" to="/projects">Browse all projects</Link></PageHeading>;
  }

  const { meta, Component } = projectPage;
  return <article className="pb-12">
    <div className="border-b border-line pb-7 pt-9">
      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500"><Link to="/projects" className="hover:text-white">Projects</Link> / {meta.category}</div>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-.07em] sm:text-6xl">{meta.name}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">{meta.summary}</p>
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-wide text-slate-500"><span className="text-slate-300">{meta.category}</span><span>{meta.status}{meta.version ? ' · ' + meta.version : ''}</span>{meta.updated && <span>Updated {meta.updated}</span>}</div>
      <div className="mt-4 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-wider">
        {meta.website && <a className="border border-slate-600 bg-panel px-3 py-1.5 text-slate-200 transition-colors hover:border-slate-400 hover:text-white" href={meta.website} target="_blank" rel="noreferrer">Live website ↗</a>}
        <a className="border border-slate-600 bg-panel px-3 py-1.5 text-slate-200 transition-colors hover:border-slate-400 hover:text-white" href={meta.repository} target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
      <div className="mt-6 border border-line bg-panel p-3"><img className="max-h-[360px] w-full object-contain" src={meta.image} alt={meta.imageAlt}/></div>
    </div>
    <Component />
  </article>;
}
