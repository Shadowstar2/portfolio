import LogList from '../../components/LogList';
import SideBox from '../../components/SideBox';
import type { ProjectMeta } from '../../types';

export const metadata: ProjectMeta = {
  slug: 'quantum-mind-research', name: 'Quantum Mind Research', category: 'Research', accent: 'cyan', status: 'IN PROGRESS', version: 'sweep 03', updated: '2026-12-08',
  summary: 'Python toy models for three-phase state transitions, reduced-state checks, and integrity decay.',
  image: '/images/quantum-mind-research.svg', imageAlt: 'Quantum Mind Research integrity sweep plot', repository: 'https://github.com/Shadowstar2'
};

export default function QuantumMindResearch() {
  const phases = [
    ['Phase I', 'Active', 'The modeled system retains its active state.'],
    ['Phase II', 'Suppressed', 'Integrity decreases while the state remains recoverable.'],
    ['Phase III', 'True Death', 'The model crosses its terminal integrity cutoff.']
  ];
  const experiments = [
    'Reduced-state no-signaling checks compare local marginals across remote settings.',
    'Integrity decay sweeps use a 0.15 cutoff to mark terminal transitions.',
    'Gradual decay preserves intermediate states; a hard threshold crossing produces a clearer terminal boundary but discards transition detail.'
  ];
  const changelog = [
    {date:'2026-12-08',text:'Ran integrity decay sweeps with a 0.15 cutoff.',project:metadata.slug},
    {date:'2025-02-08',text:'Added reduced-state no-signaling checks.',project:metadata.slug},
    {date:'2025-01-19',text:'Outlined the three-phase toy model.',project:metadata.slug}
  ];
  return <div className="grid gap-9 pt-7 lg:grid-cols-[minmax(0,1fr)_245px]">
    <div className="text-slate-300">
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Three-phase state model</h2>{phases.map(([name,state,detail])=><div className="grid gap-2 border-t border-line py-3 sm:grid-cols-[165px_1fr]" key={name}><b className="font-mono text-[10px] text-cyan-200">{name} / {state}</b><span className="text-xs text-slate-400">{detail}</span></div>)}</section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Checks &amp; trade-offs</h2><ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-400">{experiments.map(item=><li key={item}>{item}</li>)}</ul></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Recent work</h2><LogList items={changelog}/></section>
    </div>
    <aside className="grid content-start gap-3"><SideBox title="Notebooks"><a href="https://github.com/Shadowstar2" target="_blank" rel="noreferrer">01_three_phases_toy.ipynb ↗</a><a href="https://github.com/Shadowstar2" target="_blank" rel="noreferrer">03_no_signaling_and_sweeps.ipynb ↗</a></SideBox><SideBox title="Repository"><a href={metadata.repository} target="_blank" rel="noreferrer">GitHub ↗</a></SideBox></aside>
  </div>;
}
