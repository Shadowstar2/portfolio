import { useProjectChangelog } from '../lib/changelog';
import LogList from './LogList';

export default function QuantumMindResearchChangelog() {
  const { entries } = useProjectChangelog('quantum-mind-research');

  return (
    <section className="mb-9">
      <h2 className="mb-3 text-lg font-semibold">Recent work</h2>
      <LogList items={entries} pageSize={12} />
    </section>
  );
}
