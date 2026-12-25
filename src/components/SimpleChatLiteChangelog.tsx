import { useProjectChangelog } from '../lib/changelog';
import LogList from './LogList';

export default function SimpleChatLiteChangelog() {
  const { entries } = useProjectChangelog('simplechat-lite');

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Changelog</h2>
      <LogList items={entries} pageSize={12} />
    </section>
  );
}
