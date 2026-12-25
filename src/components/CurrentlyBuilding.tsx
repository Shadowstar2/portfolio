import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import { projectPages } from '../pages/projects/index';

const focus = [
  { project: 'chromoly', phase: 'Zero-copy Rust FFM bridge · v1.0.0' },
  { project: 'quantum-mind-research', phase: 'Integrity decay sweeps · cutoff 0.15' },
  { project: 'cipher', phase: 'Wave Lab + Secure Mode · v1.1.1' }
];

export default function CurrentlyBuilding() {
  return <section className="border-t border-line py-9"><SectionHeading title="Currently building" note="Active workstreams / 03"/><div className="border-t border-line">{focus.map(item => { const project=projectPages.find(({meta})=>meta.slug===item.project)!.meta; return <Link className="grid gap-1 border-b border-line py-3 text-xs sm:grid-cols-[210px_1fr_auto] sm:items-center sm:gap-4" to={'/projects/'+project.slug} key={item.project}><span className="text-slate-200">{project.name}</span><span className="font-mono text-[10px] text-slate-500">{item.phase}</span><span className="font-mono text-[9px] uppercase text-slate-300">{project.status}</span></Link>; })}</div></section>;
}
