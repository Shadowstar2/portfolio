import { Link } from 'react-router-dom';
export default function NotFound() {
  return <section className="py-24"><div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">404 / Route not found</div><h1 className="my-4 text-4xl font-semibold tracking-tight">That page isn't in this index.</h1><Link className="inline-block border border-slate-700 px-3 py-2 text-xs text-slate-200" to="/projects">Browse projects →</Link></section>;
}


