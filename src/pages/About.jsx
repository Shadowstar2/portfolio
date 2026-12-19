import PageHeading from '../components/PageHeading.jsx';
import StackGrid from '../components/StackGrid.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import site from '../data/site.json';

export default function About() {
  const project = site.profile.aboutProject;
  return <>
    <PageHeading crumb="About / 01" title="Ideas into working systems.">Independent software projects, technical experiments, and notes on what I learn along the way.</PageHeading>
    <section className="border-t border-line py-8">
      <SectionHeading title="How I work" note="Approach / practice"/>
      <p className="mb-9 max-w-3xl text-sm leading-7 text-slate-400">{site.profile.about}</p>
      <SectionHeading title="Tools I Use" note="Languages / platforms / workflow"/>
      <div className="mb-10"><StackGrid columns={site.stack}/></div>
      <SectionHeading title="Selected project" note="Minecraft / Kotlin"/>
      <article className="max-w-3xl border border-line bg-panel p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-slate-100">{project.name}</h3>
          <a className="font-mono text-[10px] uppercase tracking-wide text-slate-400 transition hover:text-white" href={project.url} target="_blank" rel="noreferrer">View repository ↗</a>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-400">{project.summary}</p>
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-wide text-slate-500">
          {project.tools.map(tool => <li key={tool}>{tool}</li>)}
        </ul>
      </article>
    </section>
  </>;
}
