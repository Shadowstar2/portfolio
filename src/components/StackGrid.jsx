export default function StackGrid({ columns }) {
  return <div className="grid border border-line sm:grid-cols-3">{columns.map((column,index) => <section className={'p-4 ' + (index ? 'border-t border-line sm:border-l sm:border-t-0' : '')} key={column.title}><h3 className="border-b border-line pb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">{column.title}</h3><ul className="mt-2.5 space-y-1 font-mono text-[11px] text-slate-300">{column.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}</div>;
}
