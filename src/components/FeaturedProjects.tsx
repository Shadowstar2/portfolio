import { Link } from 'react-router-dom';
import ProjectGrid from './ProjectGrid';
import SectionHeading from './SectionHeading';
import { projectPages } from '../pages/projects/index';

export default function FeaturedProjects() {
  return <section className="border-t border-line py-9"><SectionHeading title="Featured projects" action={<Link className="font-mono text-[10px] uppercase text-slate-400 hover:text-white" to="/projects">All projects →</Link>} /><ProjectGrid projects={projectPages.map(({meta})=>meta)}/></section>;
}
