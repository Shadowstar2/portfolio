import { Link, useParams } from 'react-router-dom';
import LogList from '../components/LogList.jsx';
import PageHeading from '../components/PageHeading.jsx';
import SideBox from '../components/SideBox.jsx';
import site from '../data/site.json';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = site.projects.find(item => item.slug === slug);
  if (!project) return <PageHeading crumb="404 / Project not found" title="That project isn't in this index."><Link className="text-slate-100 underline" to="/projects">Browse all projects</Link></PageHeading>;

  let content;
  let sidebar;
  if (project.slug === 'shadow-proxy') {
    content = <>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Architecture overview</h2><p className="mb-3 text-sm leading-7 text-slate-400">{project.description}</p><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-400">{project.architecture.map(item=><li key={item}>{item}</li>)}</ol></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Quick-link presets</h2><ul className="space-y-2 text-sm text-slate-300">{project.presets.map(item=><li key={item.url}><a className="hover:text-white" href={item.url} target="_blank" rel="noreferrer">{item.label} ↗</a></li>)}</ul></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Changelog</h2><LogList items={project.changelog}/></section>
      <section className="border-t border-line pt-4" id="terms"><h2 className="font-mono text-[10px] uppercase text-slate-300">Terms of Service</h2><p className="mt-2 text-xs leading-6 text-slate-500">{project.termsText}</p></section>
    </>;
    sidebar = <SideBox title="Project links"><a href={project.repository} target="_blank" rel="noreferrer">GitHub / Shadow Software ↗</a><a href="#terms">Terms of Service ↓</a></SideBox>;
  } else if (project.slug === 'cipher') {
    content = <>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Four-stage transform</h2><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-400">{project.stages.map(item=><li key={item}>{item}</li>)}</ol></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Wave parameters &amp; key</h2>{project.parameters.map(item=><div className="border-t border-line py-3" key={item.name}><b className="block font-mono text-[10px] text-slate-200">{item.name}</b><span className="text-xs text-slate-400">{item.value}</span></div>)}</section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Changelog</h2><LogList items={project.changelog}/></section>
      <section className="border-t border-line pt-4" id="terms"><h2 className="font-mono text-[10px] uppercase text-slate-300">Terms</h2><p className="mt-2 text-xs leading-6 text-slate-500">{project.termsText}</p></section>
    </>;
    sidebar = <><SideBox title="Project links"><a href={project.repository} target="_blank" rel="noreferrer">GitHub / Shadow Software ↗</a><a href="#terms">Terms of Use ↓</a></SideBox><SideBox title="Key reminder"><span className="font-mono text-[9px] leading-5 text-slate-400">BASE85 SHUFFLE KEY REQUIRED FOR DECODING</span></SideBox></>;
  } else {
    content = <>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Three-phase state model</h2>{project.phases.map(phase=><div className="grid gap-2 border-t border-line py-3 sm:grid-cols-[165px_1fr]" key={phase.name}><b className="font-mono text-[10px] text-cyan-200">{phase.name} / {phase.state}</b><span className="text-xs text-slate-400">{phase.detail}</span></div>)}</section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Checks &amp; trade-offs</h2><ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-400">{project.experiments.map(item=><li key={item}>{item}</li>)}</ul></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Recent work</h2><LogList items={project.changelog}/></section>
    </>;
    sidebar = <><SideBox title="Notebooks">{project.notebooks.map(item=><a href={item.url} target="_blank" rel="noreferrer" key={item.name}>{item.name} ↗</a>)}</SideBox><SideBox title="Repository"><a href={project.repository} target="_blank" rel="noreferrer">GitHub ↗</a></SideBox></>;
  }

  return <article className="pb-12">
    <div className="border-b border-line pb-7 pt-9">
      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500"><Link to="/projects" className="hover:text-white">Projects</Link> / {project.category}</div>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-.07em] sm:text-6xl">{project.name}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-wide text-slate-500"><span className="text-slate-300">{project.category}</span><span>{project.status} · {project.version}</span><span>Updated {project.updated}</span></div>
      <div className="mt-6 border border-line bg-panel p-3"><img className="max-h-[360px] w-full object-cover" src={project.image} alt={project.imageAlt}/></div>
    </div>
    <div className="grid gap-9 pt-7 lg:grid-cols-[minmax(0,1fr)_245px]"><div className="text-slate-300">{content}</div><aside className="grid content-start gap-3">{sidebar}</aside></div>
  </article>;
}
