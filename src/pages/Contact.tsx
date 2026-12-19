import PageHeading from '../components/PageHeading';
import { site } from '../data/site';
const contactClass='min-h-28 border border-line bg-panel p-4 transition-colors hover:border-slate-500';
export default function Contact() {
  return <><PageHeading crumb="Connect / 01" title="Contact Me">For project questions, research notes, or a useful collaboration:</PageHeading><section className="grid grid-cols-1 gap-3 pb-14 sm:grid-cols-2 lg:grid-cols-4">
    <a className={contactClass} href={site.profile.github} target="_blank" rel="noreferrer"><b className="mb-4 block font-mono text-[10px] uppercase text-slate-500">01 / Source</b><span className="text-sm">GitHub · Shadowstar2 ↗</span></a>
    <a className={contactClass} href={'mailto:'+site.profile.email}><b className="mb-4 block font-mono text-[10px] uppercase text-slate-500">02 / Email</b><span className="text-sm">{site.profile.email} ↗</span></a>
    <div className={contactClass}><b className="mb-4 block font-mono text-[10px] uppercase text-slate-500">03 / Discord</b><span className="text-sm">{site.profile.discord}</span></div>
    <div className={contactClass}><b className="mb-4 block font-mono text-[10px] uppercase text-slate-500">04 / Minecraft</b><span className="text-sm">{site.profile.minecraft}</span></div>
  </section></>;
}


