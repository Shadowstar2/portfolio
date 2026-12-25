import StackGrid from './StackGrid';

const tools = [
  { title: 'Languages', items: ['Python', 'TypeScript / JavaScript', 'Kotlin', 'Java', 'HTML + CSS'] },
  { title: 'Research & Simulation', items: ['NumPy', 'Jupyter Notebooks', 'Google Colab', 'Toy models', 'Parameter sweeps'] },
  { title: 'Web & Deployment', items: ['React', 'React Router', 'Vite', 'Tailwind CSS', 'Cloudflare Workers', 'Cloudflare Pages', 'Cloudflare D1 (SQLite)', 'Cloudflare R2 (Object Storage)', 'Supabase', 'Service Workers'] },
  { title: 'Build & Dev Tools', items: ['Git / GitHub', 'Gradle', 'Paper', 'Velocity', 'OpenCode', 'Google Antigravity'] }
];

export default function ToolsIUse() {
  return <StackGrid columns={tools} />;
}
