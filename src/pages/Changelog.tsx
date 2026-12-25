import { useEffect, useMemo, useState } from 'react';
import LogList from '../components/LogList';
import PageHeading from '../components/PageHeading';
import { getEntryHref, useChangelog } from '../lib/changelog';

const PAGE_SIZE = 50;

export default function Changelog() {
  const { entries, loading, lastSyncedAt } = useChangelog();
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [page, setPage] = useState<number>(1);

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

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [selectedProject]);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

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
                : 'border-slate-700 bg-panel/60 text-slate-300 hover:border-slate-500 hover:text-white')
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
                  : 'border-slate-700 bg-panel/60 text-slate-300 hover:border-slate-500 hover:text-white')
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

      {paginated.length > 0 ? (
        <LogList items={paginated} projectHref={getEntryHref} showProject />
      ) : (
        <p className="py-8 font-mono text-xs text-slate-500">
          {loading ? 'Loading commits from GitHub…' : 'No commits found.'}
        </p>
      )}

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] uppercase tracking-wider">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => {
              setPage(p => Math.max(1, p - 1));
              window.scrollTo(0, 0);
            }}
            className="border border-slate-600 bg-panel px-3 py-1.5 text-slate-200 transition-colors hover:border-slate-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>

          <span className="text-slate-500">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => {
              setPage(p => Math.min(totalPages, p + 1));
              window.scrollTo(0, 0);
            }}
            className="border border-slate-600 bg-panel px-3 py-1.5 text-slate-200 transition-colors hover:border-slate-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next page →
          </button>
        </div>
      )}
    </div>
  );
}
