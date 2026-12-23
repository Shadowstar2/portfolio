import LogList from '../../components/LogList';
import SideBox from '../../components/SideBox';
import type { ProjectMeta } from '../../types';

export const metadata: ProjectMeta = {
  slug: 'simplechat-lite',
  name: 'SimpleChat Lite',
  category: 'Web & Tools',
  accent: 'blue',
  status: 'ACTIVE',
  version: 'v1.0.0',
  updated: '2026-12-22',
  summary: 'A lightweight browser chat app using React, a Cloudflare Worker, and D1.',
  image: '/images/simplechat-lite.svg',
  imageAlt: 'SimpleChat Lite React, Worker, and D1 architecture diagram',
  repository: 'https://github.com/Shadowstar2/simplechat-lite'
};

const apiRoutes = [
  ['POST', '/api/auth/register', 'Create an account'],
  ['POST', '/api/auth/login', 'Start an authenticated session'],
  ['POST', '/api/auth/logout', 'End the current session'],
  ['GET', '/api/auth/me', 'Read the current account'],
  ['GET · POST', '/api/messages', 'Read and send session-protected messages']
];

const changelog = [
  {date:'2026-12-22',text:'Released SimpleChat Lite v1.0.0.',project:metadata.slug},
  {date:'2026-12-22',text:'Clear stale messages when switching chats so the selected conversation opens at the bottom.',project:metadata.slug},
  {date:'2026-12-21',text:'Started development of SimpleChat Lite.',project:metadata.slug}
];

export default function SimpleChatLite() {
  return <div className="grid gap-9 pt-7 lg:grid-cols-[minmax(0,1fr)_245px]">
    <div className="text-slate-300">
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">App architecture</h2><p className="text-sm leading-7 text-slate-400">SimpleChat Lite is a browser chat app built with React, TypeScript, Vite, and Tailwind CSS. A Cloudflare Worker serves the API and the frontend assets, while Cloudflare D1 stores users, sessions, and messages. The interface includes account screens, a conversation list, and a message pane for the selected chat.</p></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Authentication &amp; sessions</h2><ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-400"><li>Usernames are trimmed, normalized to lowercase, and restricted to 3–20 letters, numbers, or underscores.</li><li>Passwords are hashed with Web Crypto PBKDF2-SHA256 using 100,000 iterations, a per-user random 16-byte salt, and a server-side pepper.</li><li>Session tokens are random; only their SHA-256 hashes are stored in D1. The browser receives an HttpOnly, SameSite=Lax cookie that is Secure on HTTPS.</li><li>Message requests require a session, and the sender identity is derived from the authenticated session.</li></ul></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Worker API</h2><div className="overflow-x-auto border border-line"><table className="w-full min-w-[470px] border-collapse text-left text-xs"><thead className="bg-panel font-mono text-[9px] uppercase tracking-wide text-slate-500"><tr><th className="p-3">Method</th><th className="p-3">Route</th><th className="p-3">Purpose</th></tr></thead><tbody>{apiRoutes.map(([method,route,purpose])=><tr className="border-t border-line" key={method+route}><td className="p-3 font-mono text-[10px] text-sky-200">{method}</td><td className="p-3 font-mono text-[10px] text-slate-300">{route}</td><td className="p-3 text-slate-400">{purpose}</td></tr>)}</tbody></table></div></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Cloudflare setup</h2><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-400"><li>Create a D1 database and apply <code className="font-mono text-[11px] text-slate-300">schema.sql</code>.</li><li>Bind the database to the Worker as <code className="font-mono text-[11px] text-slate-300">DB</code>.</li><li>Set the <code className="font-mono text-[11px] text-slate-300">PASSWORD_PEPPER</code> Worker secret in the Cloudflare dashboard.</li><li>Build the static frontend and run the Worker locally with Wrangler.</li></ol></section>
      <section><h2 className="mb-3 text-lg font-semibold">Recent update</h2><LogList items={changelog}/></section>
    </div>
    <aside className="grid content-start gap-3"><SideBox title="Repository"><a href={metadata.repository} target="_blank" rel="noreferrer">GitHub / Shadowstar2 ↗</a><a href={metadata.repository + '/blob/main/README.md'} target="_blank" rel="noreferrer">Setup guide ↗</a></SideBox><SideBox title="Built with"><span>React · TypeScript · Vite</span><span>Tailwind CSS</span><span>Cloudflare Workers</span><span>Cloudflare D1</span><span>Web Crypto API</span></SideBox><SideBox title="License"><span>MIT</span></SideBox></aside>
  </div>;
}
