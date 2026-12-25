import LogList from '../../components/LogList';
import SideBox from '../../components/SideBox';
import { useProjectChangelog } from '../../lib/changelog';
import type { ProjectMeta } from '../../types';

export const metadata: ProjectMeta = {
  slug: 'simplebroadcast', name: 'SimpleBroadcast', category: 'Web & Tools', accent: 'amber', status: 'OPEN SOURCE', version: 'v1.3.0',
  summary: 'A Kotlin broadcast plugin with separate Paper server and Velocity proxy modules.',
  image: '/images/simplebroadcast.svg', imageAlt: 'SimpleBroadcast Paper and Velocity module diagram', repository: 'https://github.com/Shadowstar2/SimpleBroadcast'
};

export default function SimpleBroadcast() {
  const { entries: changelog } = useProjectChangelog(metadata.slug);
  const features = [
    'MiniMessage formatting for colors, gradients, hover text, and click actions.',
    'Scheduled auto-broadcasts with configurable intervals and random or sequential message selection.',
    'Optional broadcast sounds and minimum-player thresholds.',
    'Strict default-deny command access, with operator, permission, and trusted-user controls.',
    'Smart tab completion for commands, players, servers, and formatting tags.'
  ];
  const commands = [
    ['Paper','/broadcast <message>','/bc · /bcast · /announce','simplebroadcast.use'],
    ['Paper','/simplebroadcast reload','—','simplebroadcast.reload'],
    ['Velocity','/broadcast <all|server> <message>','/bc · /bcast · /announce','simplebroadcast.use'],
    ['Velocity','/simplebroadcastvelocity reload','/sbv','simplebroadcast.reload']
  ];
  return <div className="grid gap-9 pt-7 lg:grid-cols-[minmax(0,1fr)_245px]">
    <div className="text-slate-300">
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Two server environments</h2><p className="mb-4 text-sm leading-7 text-slate-400">SimpleBroadcast provides configurable broadcasts for Minecraft servers and proxy networks. The multi-module Gradle project has standalone Paper and Velocity plugins, with MiniMessage formatting, optional sound, scheduled messages, and permission or trusted-user access controls.</p><div className="border-t border-line py-3"><h3 className="font-mono text-[10px] uppercase text-amber-200">Paper</h3><p className="mt-1 text-xs leading-6 text-slate-400">Server plugin for broadcasts to online players and console, with optional PlaceholderAPI support.</p></div><div className="border-t border-line py-3"><h3 className="font-mono text-[10px] uppercase text-amber-200">Velocity</h3><p className="mt-1 text-xs leading-6 text-slate-400">Proxy plugin for network-wide or backend-targeted broadcasts, with live command synchronization.</p></div></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Features</h2><ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-400">{features.map(feature=><li key={feature}>{feature}</li>)}</ul></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Commands &amp; permissions</h2><div className="overflow-x-auto border border-line"><table className="w-full min-w-[560px] border-collapse text-left text-xs"><thead className="bg-panel font-mono text-[9px] uppercase tracking-wide text-slate-500"><tr><th className="p-3">Platform</th><th className="p-3">Command</th><th className="p-3">Aliases</th><th className="p-3">Permission</th></tr></thead><tbody>{commands.map(([platform,command,aliases,permission])=><tr className="border-t border-line" key={platform+command}><td className="p-3 text-slate-300">{platform}</td><td className="p-3 font-mono text-[10px] text-slate-300">{command}</td><td className="p-3 font-mono text-[10px] text-slate-400">{aliases}</td><td className="p-3 font-mono text-[10px] text-slate-400">{permission}</td></tr>)}</tbody></table></div></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Changelog</h2><LogList items={changelog} pageSize={12} /></section>
    </div>
    <aside className="grid content-start gap-3"><SideBox title="Repository"><a href={metadata.repository} target="_blank" rel="noreferrer">GitHub / Shadowstar2 ↗</a><a href={metadata.repository + '/releases'} target="_blank" rel="noreferrer">Releases ↗</a></SideBox><SideBox title="Built with"><span>Kotlin 2.1</span><span>Paper 1.21+</span><span>Velocity 3.4+</span><span>Gradle multi-module build</span></SideBox></aside>
  </div>;
}
