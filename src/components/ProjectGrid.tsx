import ProjectCard from './ProjectCard';
import type { ProjectMeta } from '../types';
export default function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  return <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>;
}


