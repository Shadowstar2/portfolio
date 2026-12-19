import { Link } from 'react-router-dom';
import type { ChangeLogEntry } from '../types';
interface LogListProps { items?: ChangeLogEntry[]; projectHref?: (item: ChangeLogEntry) => string }
export default function LogList({ items = [], projectHref }: LogListProps) {
  return <ul>{items.map((item, index) => {
    const row = <><time className="font-mono text-[10px] text-slate-500">{item.date}</time><span className="text-xs text-slate-300">{item.text}</span>{projectHref && <span className="font-mono text-xs text-slate-500">↗</span>}</>;
    return <li className="border-b border-line/80" key={item.date + '-' + index}>{projectHref ? <Link className="grid grid-cols-[88px_1fr_auto] items-baseline gap-3 py-2.5 sm:grid-cols-[125px_1fr_auto]" to={projectHref(item)}>{row}</Link> : <div className="grid grid-cols-[88px_1fr] items-baseline gap-3 py-2.5 sm:grid-cols-[125px_1fr]">{row}</div>}</li>;
  })}</ul>;
}


