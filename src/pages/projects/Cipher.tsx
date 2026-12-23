import LogList from '../../components/LogList';
import SideBox from '../../components/SideBox';
import type { ProjectMeta } from '../../types';

export const metadata: ProjectMeta = {
  slug: 'cipher', name: 'Cipher', category: 'Cryptography', accent: 'mint', status: 'ACTIVE', version: 'v1.1.1', updated: '2026-12-20',
  summary: 'A two-mode cryptography app: an educational wave transform and browser-native AES-GCM authenticated encryption.',
  image: '/images/cipher.svg', imageAlt: 'Cipher Wave Lab and Secure Mode diagram', repository: 'https://github.com/Shadowstar2/cipher'
};

const stages = [
  'Index and hex: map supported symbols into a custom 95-character alphabet; normalize unsupported symbols and reversibly escape line breaks, em dashes, and literal tildes.',
  "Binary expansion: display each custom index as eight bits. These bits represent the alphabet index, not the character's ASCII code.",
  'Modular wave: shift each index by floor(amplitude × sin(frequency × position)), modulo 95; reverse the same offset when decoding.',
  'Keyed Base85: seed a Fisher–Yates shuffle for a key-specific alphabet, then encode transformed values as base-95 digits with a leading sentinel into that Base85 alphabet.'
];
const parameters = [
  ['Amplitude', 'Sets the maximum modular displacement of the wave.'],
  ['Frequency', 'Controls how quickly the sine wave changes across character positions.'],
  ['Secret key', 'The Wave Lab needs the same key, amplitude, and frequency for decryption.'],
  ['Patristocrat mode', 'Removes horizontal whitespace before encoding while preserving line breaks.']
];
const secureDetails = [
  ['Cipher', 'AES-256-GCM authenticated encryption using the browser Web Crypto API.'],
  ['Key derivation', 'PBKDF2-HMAC-SHA256 with 600,000 iterations and the exact UTF-8 passphrase bytes.'],
  ['Fresh randomness', 'Each encryption gets a random 16-byte salt and 12-byte nonce.'],
  ['Payload', 'Versioned cpro1. Base64url payload; wrong keys and modified ciphertext fail authentication.'],
  ['Key handling', 'Keys remain in component memory; text and key processing stay on the client. Secure Mode needs HTTPS or localhost.']
];
const changelog = [
  {date:'2026-12-20',text:'Added a security policy and clarified vulnerability reporting scope.',project:metadata.slug},
  {date:'2026-12-19',text:'Released Secure Mode with PBKDF2-SHA256, AES-256-GCM, versioned Base64url payloads, and tamper detection.',project:metadata.slug},
  {date:'2026-12-14',text:'Released the four-stage educational Wave Encryption Lab.',project:metadata.slug}
];

export default function Cipher() {
  return <div className="grid gap-9 pt-7 lg:grid-cols-[minmax(0,1fr)_245px]">
    <div className="text-slate-300">
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">The four-stage Wave Lab</h2><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-400">{stages.map(stage=><li key={stage}>{stage}</li>)}</ol></section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Wave parameters &amp; key</h2>{parameters.map(([name,value])=><div className="border-t border-line py-3" key={name}><b className="block font-mono text-[10px] text-slate-200">{name}</b><span className="text-xs text-slate-400">{value}</span></div>)}</section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Secure Mode · AES-GCM</h2><p className="mb-3 text-sm leading-7 text-slate-400">A separate browser-native authenticated encryption mode; it does not use the educational wave transform.</p>{secureDetails.map(([name,value])=><div className="grid gap-1 border-t border-line py-3 sm:grid-cols-[145px_1fr]" key={name}><b className="font-mono text-[10px] text-emerald-200">{name}</b><span className="text-xs leading-6 text-slate-400">{value}</span></div>)}</section>
      <section className="mb-9"><h2 className="mb-3 text-lg font-semibold">Changelog</h2><LogList items={changelog}/></section>
      <section className="border-t border-line pt-4" id="terms"><h2 className="font-mono text-[10px] uppercase text-slate-300">Terms &amp; security limits</h2><p className="mt-2 text-xs leading-6 text-slate-500">The Wave Encryption Lab is an educational visual transform and does not provide secure encryption. Secure Mode uses browser Web Crypto AES-GCM but has not had an independent security audit. Do not rely on the Wave Lab for sensitive information; evaluate your needs before using Secure Mode for important data.</p></section>
    </div>
    <aside className="grid content-start gap-3"><SideBox title="Project links"><a href={metadata.repository} target="_blank" rel="noreferrer">GitHub / Shadow Software ↗</a><a href={metadata.repository + '/releases'} target="_blank" rel="noreferrer">Releases ↗</a><a href="#terms">Terms ↓</a></SideBox><SideBox title="Two modes"><span>Wave Lab · educational transform</span><span>Secure Mode · authenticated encryption</span></SideBox></aside>
  </div>;
}
