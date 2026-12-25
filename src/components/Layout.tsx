import { Link, NavLink, Outlet } from 'react-router-dom';
import type { NavLinkRenderProps } from 'react-router-dom';
export default function Layout() {
  const navClass = ({ isActive }: NavLinkRenderProps) => 'transition-colors hover:text-white ' + (isActive ? 'text-white' : 'text-slate-400');
  return <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 sm:px-8">
    <header className="flex min-h-[68px] items-center gap-5 border-b border-line">
      <Link className="mr-auto flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.08em] text-slate-200" to="/"><span className="grid size-8 place-items-center border border-slate-700 text-xs">S/</span><span>Shadow Software</span></Link>
      <nav aria-label="Main navigation" className="flex gap-4 text-xs sm:gap-7"><NavLink className={navClass} to="/projects">Projects</NavLink><NavLink className={navClass} to="/changelog">Changelog</NavLink><NavLink className={navClass} to="/about">About</NavLink><NavLink className={navClass} to="/contact">Contact</NavLink></nav>
      <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-slate-400 md:flex"><i className="size-1.5 rounded-full bg-emerald-300"/>Open to ideas</span>
    </header>
    <main className="flex-1"><Outlet /></main>
    <footer className="flex flex-col gap-4 border-t border-line py-5 font-mono text-[9px] uppercase tracking-wider text-slate-500 sm:flex-row sm:items-center sm:justify-between">
      <span>© {new Date().getFullYear()} ShadowstarDev · Portfolio Website</span>
      <nav aria-label="Footer navigation" className="flex gap-4"><Link to="/">Home</Link><Link to="/projects">Projects</Link><Link to="/changelog">Changelog</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></nav>
      <a href="https://github.com/Shadowstar2" target="_blank" rel="noreferrer">GitHub ↗</a>
    </footer>
  </div>;
}


