import ProjectCard from './ProjectCard.jsx';
export default function ProjectGrid({ projects }) {
  return <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>;
}
