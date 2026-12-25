import { Link } from 'react-router-dom';
import type { ChangeLogEntry } from '../types';

interface LogListProps {
  items: ChangeLogEntry[];
  projectHref?: (item: ChangeLogEntry) => string | undefined;
  showProject?: boolean;
}

export default function LogList({ items, projectHref, showProject = false }: LogListProps) {
  return (
    <ul>
      {items.map((item, index) => {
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
  );
}
