import LogList from './LogList';

export const quantumMindResearchUpdates = [
  {
    date: '2026-12-08',
    text: 'Ran Quantum Mind integrity decay sweeps at a 0.15 cutoff',
    project: 'quantum-mind-research'
  }
];

export default function QuantumMindResearchChangelog() {
  return <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Recent work</h2><LogList items={quantumMindResearchUpdates}/></section>;
}
