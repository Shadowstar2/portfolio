import { useMemo, useState } from 'react';
import LogList from '../components/LogList';
import PageHeading from '../components/PageHeading';
import { getEntryHref, useChangelog } from '../lib/changelog';

export default function Changelog() {
  const { entries, loading, lastSyncedAt } = useChangelog();
  const [selectedProject, setSelectedProject] = useState<string>('all');

  const projects = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of entries) {
      counts.set(entry.project, (counts.get(entry.project) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [entries]);

  const filtered = useMemo(
    () =>
      selectedProject === 'all'
        ? entries
        : entries.filter(entry => entry.project === selectedProject),
    [entries, selectedProject]
  );

  const syncNote = lastSyncedAt
    ? `Snapshot ${lastSyncedAt.slice(0, 10)} · Live GitHub sync`
    : 'Live GitHub sync';

  return (
    <div className="pb-12">
      <PageHeading crumb="Changelog / Public commits" title="Full commit history">
        Every commit across public Shadowstar2 repositories, combining weekly snapshots with live updates. ({syncNote})
      </PageHeading>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedProject('all')}
            className={
              'border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ' +
              (selectedProject === 'all'
                ? 'border-slate-400 bg-panel text-white'
                : 'border-line text-slate-400 hover:border-slate-600 hover:text-slate-200')
            }
          >
            All ({entries.length})
          </button>
          {projects.map(([project, count]) => (
            <button
              type="button"
              key={project}
              onClick={() => setSelectedProject(project)}
              className={
                'border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ' +
                (selectedProject === project
                  ? 'border-slate-400 bg-panel text-white'
                  : 'border-line text-slate-400 hover:border-slate-600 hover:text-slate-200')
              }
            >
              {project} ({count})
            </button>
          ))}
        </div>

        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
          {loading ? 'Checking GitHub…' : `${filtered.length} entries`}
        </span>
      </div>

      <LogList items={filtered} projectHref={getEntryHref} showProject />
    </div>
  );
}
