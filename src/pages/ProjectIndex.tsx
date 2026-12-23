import { useState } from 'react';
import PageHeading from '../components/PageHeading';
import ProjectGrid from '../components/ProjectGrid';
import { projectPages } from './projects/index';

const categories = ['All', 'Web & Tools', 'Cryptography', 'Research'];
export default function Projects() {
  const [filter,setFilter]=useState('All');
  const projects=projectPages.map(({ meta })=>meta);
  const visible=projects.filter(project=>filter==='All'||project.category===filter);
  return <><PageHeading crumb="Index / 01" title="Projects">Small tools and research notes, built in public and documented as they evolve.</PageHeading>
    <section className="pb-12"><div aria-label="Filter projects" className="mb-5 flex gap-5 border-b border-line" role="tablist">{categories.map(category=><button aria-selected={filter===category} className={'border-b pb-2.5 font-mono text-[10px] uppercase tracking-wide transition ' +(filter===category?'border-slate-100 text-slate-100':'border-transparent text-slate-500 hover:text-slate-300')} key={category} onClick={()=>setFilter(category)} role="tab">{category}</button>)}</div><ProjectGrid projects={visible}/></section>
  </>;
}


