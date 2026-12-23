import LogList from './LogList';

export default function SimpleChatLiteChangelog() {
  return <section>
    <h2 className="mb-3 text-lg font-semibold">Changelog</h2>
    <LogList items={[
      { date: '2026-12-22', text: 'Released SimpleChat Lite v1.0.0.', project: 'simplechat-lite' },
      { date: '2026-12-22', text: 'Clear stale messages when switching chats so the selected conversation opens at the bottom.', project: 'simplechat-lite' },
      { date: '2026-12-21', text: 'Started development of SimpleChat Lite.', project: 'simplechat-lite' }
    ]}/>
  </section>;
}
