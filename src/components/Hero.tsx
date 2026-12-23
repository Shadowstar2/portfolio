import { Link } from 'react-router-dom';

export default function Hero() {
  return <section className="max-w-4xl py-14 sm:py-20">
    <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-400"><span className="h-px w-6 bg-slate-500"/>Independent builder · software / research</div>
    <h1 className="mt-5 text-[clamp(2.7rem,7vw,4.8rem)] font-semibold leading-[1.04] tracking-[-.075em] text-slate-100">Systems, questions,<br/>and working notes.</h1>
    <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">I create tools for software systems and theoretical research.</p>
    <div className="mt-6 flex gap-2.5"><Link className="inline-flex items-center gap-4 border border-slate-200 bg-slate-200 px-3.5 py-2 text-xs text-slate-950 transition hover:bg-white" to="/projects">View Projects <span className="font-mono">↗</span></Link><Link className="inline-flex items-center gap-4 border border-slate-700 px-3.5 py-2 text-xs text-slate-200 transition hover:border-slate-400" to="/contact">Contact <span className="font-mono">↗</span></Link></div>
    <div className="mt-7 font-mono text-[10px] uppercase tracking-wider text-slate-500">Status: <b className="font-normal text-emerald-100/80">Building // Quantum Mind Research &amp; Cipher</b></div>
  </section>;
}
