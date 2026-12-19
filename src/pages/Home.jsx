import { Link } from 'react-router-dom';
import site from '../data/site.json';
import LogList from '../components/LogList.jsx';
import ProjectGrid from '../components/ProjectGrid.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import StackGrid from '../components/StackGrid.jsx';

export default function Home() {
  return <>
    <section className="max-w-4xl py-14 sm:py-20">
      <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-400"><span className="h-px w-6 bg-slate-500"/>Independent builder · software / research</div>
      <h1 className="mt-5 text-[clamp(2.7rem,7vw,4.8rem)] font-semibold leading-[1.04] tracking-[-.075em] text-slate-100">Systems, questions,<br/>and working notes.</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">{site.profile.positioning}</p>
      <div className="mt-6 flex gap-2.5"><Link className="inline-flex items-center gap-4 border border-slate-200 bg-slate-200 px-3.5 py-2 text-xs text-slate-950 transition hover:bg-white" to="/projects">View Projects <span className="font-mono">↗</span></Link><Link className="inline-flex items-center gap-4 border border-slate-700 px-3.5 py-2 text-xs text-slate-200 transition hover:border-slate-400" to="/contact">Contact <span className="font-mono">↗</span></Link></div>
      <div className="mt-7 font-mono text-[10px] uppercase tracking-wider text-slate-500">Status: <b className="font-normal text-emerald-100/80">Building // Quantum Mind Research &amp; Cipher</b></div>
    </section>
    <section className="border-t border-line py-9"><SectionHeading title="Featured projects" action={<Link className="font-mono text-[10px] uppercase text-slate-400 hover:text-white" to="/projects">All projects →</Link>} /><ProjectGrid projects={site.projects}/></section>
    <section className="border-t border-line py-9"><SectionHeading title="Currently building" note="Active workstreams / 03"/><div className="border-t border-line">{site.focus.map(focus => { const project=site.projects.find(item=>item.slug===focus.project); return <Link className="grid gap-1 border-b border-line py-3 text-xs sm:grid-cols-[210px_1fr_auto] sm:items-center sm:gap-4" to={'/projects/'+project.slug} key={focus.project}><span className="text-slate-200">{project.name}</span><span className="font-mono text-[10px] text-slate-500">{focus.phase}</span><span className="font-mono text-[9px] uppercase text-slate-300">{project.status}</span></Link>; })}</div></section>
    <section className="border-t border-line py-9"><SectionHeading title="Recent logs" note="Changelog / latest first"/><LogList items={site.logs} projectHref={item=>'/projects/'+item.project}/></section>
    <section className="border-t border-line py-9"><SectionHeading title="Tools I Use" note="Languages / platforms / workflow"/><StackGrid columns={site.stack}/></section>
    <section id="about" className="border-t border-line py-9"><SectionHeading title="About me" note="Method / practice"/><p className="max-w-3xl text-sm leading-7 text-slate-400">{site.profile.about}</p></section>
  </>;
}
