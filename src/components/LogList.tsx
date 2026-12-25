import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ChangeLogEntry } from '../types';

interface LogListProps {
  items: ChangeLogEntry[];
  projectHref?: (item: ChangeLogEntry) => string | undefined;
  showProject?: boolean;
  pageSize?: number;
}

export default function LogList({ items, projectHref, showProject = false, pageSize }: LogListProps) {
  const [page, setPage] = useState(1);

  const totalPages = pageSize ? Math.max(1, Math.ceil(items.length / pageSize)) : 1;
  const currentPage = Math.min(page, totalPages);
  const visibleItems = pageSize
    ? items.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : items;

  return (
    <>
      <ul>
        {visibleItems.map((item, index) => {
          const href = projectHref?.(item);
          const isExternal = Boolean(href && /^https?:\/\//.test(href));
          const row = (
            <>
              <time className="font-mono text-[10px] text-slate-500">{item.date}</time>
              <span className="text-xs text-slate-300">
                {showProject && (
                  <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    [{item.project}]
                  </span>
                )}
                {item.text}
              </span>
              {href && <span className="font-mono text-xs text-slate-500">↗</span>}
            </>
          );

          const rowClass = href
            ? 'grid grid-cols-[88px_1fr_auto] items-baseline gap-3 py-2.5 transition-colors hover:text-white sm:grid-cols-[125px_1fr_auto]'
            : 'grid grid-cols-[88px_1fr] items-baseline gap-3 py-2.5 sm:grid-cols-[125px_1fr]';

          return (
            <li className="border-b border-line/80" key={item.sha ?? `${item.date}-${item.project}-${index}`}>
              {href ? (
                isExternal ? (
                  <a className={rowClass} href={href} target="_blank" rel="noreferrer">
                    {row}
                  </a>
                ) : (
                  <Link className={rowClass} to={href}>
                    {row}
                  </Link>
                )
              ) : (
                <div className={rowClass}>{row}</div>
              )}
            </li>
          );
        })}
      </ul>

      {pageSize && totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between pt-2 font-mono text-[10px] uppercase tracking-wider">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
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
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            className="border border-slate-600 bg-panel px-3 py-1.5 text-slate-200 transition-colors hover:border-slate-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next page →
          </button>
        </div>
      )}
    </>
  );
}
