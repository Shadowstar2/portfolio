import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import LogList from '../components/LogList';
import ProjectGrid from '../components/ProjectGrid';
import SectionHeading from '../components/SectionHeading';
import ToolsIUse from '../components/ToolsIUse';
import { projectPages } from './projects/index';
import type { ChangeLogEntry } from '../types';

const currentFocus = [
  { project: 'quantum-mind-research', phase: 'Integrity decay sweeps · cutoff 0.15' },
  { project: 'cipher', phase: 'Wave Lab + Secure Mode · v1.1.1' },
  { project: 'shadow-proxy', phase: '1h session lifecycle · v1.4' }
];
const recentLogs: ChangeLogEntry[] = [
  { date: '2026-12-22', text: 'Released SimpleChat Lite v1.0.0', project: 'simplechat-lite' },
  { date: '2026-12-22', text: 'Fixed stale messages when switching chats in SimpleChat Lite', project: 'simplechat-lite' },
  { date: '2026-12-21', text: 'Started development of SimpleChat Lite', project: 'simplechat-lite' },
  { date: '2026-12-20', text: 'Added a security policy and clarified vulnerability reporting for Cipher', project: 'cipher' },
  { date: '2026-12-19', text: 'Released Cipher Secure Mode with AES-256-GCM authenticated encryption', project: 'cipher' },
  { date: '2026-12-08', text: 'Ran Quantum Mind integrity decay sweeps at a 0.15 cutoff', project: 'quantum-mind-research' },
  { date: '2025-02-18', text: 'Tightened the Shadow Proxy session lifecycle', project: 'shadow-proxy' }
];

export default function Home() {
  return <>
    <Hero />
    <section className="border-t border-line py-9"><SectionHeading title="Featured projects" action={<Link className="font-mono text-[10px] uppercase text-slate-400 hover:text-white" to="/projects">All projects →</Link>} /><ProjectGrid projects={projectPages.map(({meta})=>meta)}/></section>
    <section className="border-t border-line py-9"><SectionHeading title="Currently building" note="Active workstreams / 03"/><div className="border-t border-line">{currentFocus.map(focus => { const project=projectPages.find(({meta})=>meta.slug===focus.project)!.meta; return <Link className="grid gap-1 border-b border-line py-3 text-xs sm:grid-cols-[210px_1fr_auto] sm:items-center sm:gap-4" to={'/projects/'+project.slug} key={focus.project}><span className="text-slate-200">{project.name}</span><span className="font-mono text-[10px] text-slate-500">{focus.phase}</span><span className="font-mono text-[9px] uppercase text-slate-300">{project.status}</span></Link>; })}</div></section>
    <section className="border-t border-line py-9"><SectionHeading title="Recent logs" note="Changelog / latest first"/><LogList items={recentLogs} projectHref={item=>'/projects/'+item.project}/></section>
    <section className="border-t border-line py-9"><SectionHeading title="Tools I Use" note="Languages / platforms / workflow"/><ToolsIUse /></section>
    <section id="about" className="border-t border-line py-9"><SectionHeading title="About me" note="Method / practice"/><p className="max-w-3xl text-sm leading-7 text-slate-400">I'm Yang, also known as ShadowstarDev. I learn by building focused experiments, sharing progress through incremental commits, and documenting what the work teaches me.</p></section>
  </>;
}


