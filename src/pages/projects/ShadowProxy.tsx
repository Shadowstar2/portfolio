import { Link } from 'react-router-dom';
import LogList from '../../components/LogList';
import SideBox from '../../components/SideBox';
import type { ProjectMeta } from '../../types';

export const metadata: ProjectMeta = {
  slug: 'shadow-proxy', name: 'Shadow Proxy', category: 'Web & Tools', accent: 'violet', status: 'ACTIVE', version: 'v1.4', updated: '2025-02-18',
  summary: 'An edge-relayed web proxy with a service worker and a deliberately short session lifecycle.',
  image: '/images/shadow-proxy.svg', imageAlt: 'Shadow Proxy architecture diagram', repository: 'https://github.com/Shadowstar2'
};

export default function ShadowProxy() {
  return <div className="grid gap-9 pt-7 lg:grid-cols-[minmax(0,1fr)_245px]">
    <div className="text-slate-300">
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Architecture overview</h2><p className="mb-3 text-sm leading-7 text-slate-400">Shadow Proxy is an edge-relayed browsing layer. Its service worker coordinates client requests and navigation while a one-hour session lifecycle bounds temporary state.</p><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-400"><li>The browser UI submits a destination to the relay.</li><li>The edge worker validates and forwards the request.</li><li>An active service worker coordinates client navigation and cached shell assets.</li><li>Session state expires after 1h; a new session starts cleanly.</li></ol></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Quick-link presets</h2><ul className="space-y-2 text-sm text-slate-300"><li><a className="hover:text-white" href="https://developer.mozilla.org" target="_blank" rel="noreferrer">Example documentation ↗</a></li><li><a className="hover:text-white" href="https://arxiv.org" target="_blank" rel="noreferrer">Example research ↗</a></li></ul></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Changelog</h2><LogList items={[{date:'2025-02-18',text:'Refined session expiry and service-worker lifecycle handling.',project:metadata.slug},{date:'2025-01-30',text:'Moved relay routing into the edge request path.',project:metadata.slug}]}/></section>
      <section className="border-t border-line pt-4" id="terms"><h2 className="font-mono text-[10px] uppercase text-slate-300">Terms of Service</h2><p className="mt-2 text-xs leading-6 text-slate-500">Shadow Proxy is an experimental browsing tool. Users are responsible for requests they make and for respecting the policies of destination services.</p></section>
    </div>
    <aside><SideBox title="Project links"><a href={metadata.repository} target="_blank" rel="noreferrer">GitHub / Shadow Software ↗</a><Link to="#terms">Terms of Service ↓</Link></SideBox></aside>
  </div>;
}
