import LogList from './LogList';
import SectionHeading from './SectionHeading';

export default function RecentLogs() {
  return <section className="border-t border-line py-9">
    <SectionHeading title="Recent logs" note="Changelog / latest first"/>
    <LogList items={[
      { date: '2026-12-22', text: 'Released SimpleChat Lite v1.0.0', project: 'simplechat-lite' },
      { date: '2026-12-22', text: 'Fixed stale messages when switching chats in SimpleChat Lite', project: 'simplechat-lite' },
      { date: '2026-12-21', text: 'Started development of SimpleChat Lite', project: 'simplechat-lite' },
      { date: '2026-12-20', text: 'Added a security policy and clarified vulnerability reporting for Cipher', project: 'cipher' },
      { date: '2026-12-19', text: 'Released Cipher Secure Mode with AES-256-GCM authenticated encryption', project: 'cipher' },
      { date: '2026-12-08', text: 'Ran Quantum Mind integrity decay sweeps at a 0.15 cutoff', project: 'quantum-mind-research' },
      { date: '2025-02-18', text: 'Tightened the Shadow Proxy session lifecycle', project: 'shadow-proxy' }
    ]} projectHref={item => '/projects/' + item.project}/>
  </section>;
}
