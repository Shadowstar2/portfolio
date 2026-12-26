import LogList from '../../components/LogList';
import SideBox from '../../components/SideBox';
import { useProjectChangelog } from '../../lib/changelog';
import type { ProjectMeta } from '../../types';

export const metadata: ProjectMeta = {
  slug: 'chromoly',
  name: 'Chromoly',
  category: 'Web & Tools',
  accent: 'amber',
  status: 'ACTIVE',
  version: 'v1.0.0',
  updated: '2026-12-25',
  summary:
    'A single-JAR Paper 1.21+ plugin and Kotlin SDK backed by a zero-copy off-heap Rust compute bridge using Java FFM and Rayon.',
  image: '/images/chromoly.svg',
  imageAlt: 'Chromoly Paper, Java FFM, and Rust compute bridge diagram',
  repository: 'https://github.com/Shadowstar2/Chromoly'
};

const architecturePoints = [
  ['Single-JAR distribution', 'Gradle compiles rust-core and embeds platform cdylibs under natives/<os>-<arch>/. At runtime, ChromolyPlugin extracts, SHA-256 verifies, and loads the matching binary via FFM SymbolLookup.libraryLookup.'],
  ['Memory & FFM', 'One process-wide Arena.ofShared() allocation backs both SPSC ring buffers and a pre-allocated off-heap payload slab, using bulk MemorySegment.copy alongside ValueLayout, VarHandle, and Linker.'],
  ['SPSC topology', 'One channel pair (cmdRing: JVM → Rust, cplRing: Rust → JVM) where Paper’s main tick thread is the sole producer/consumer, drained once per tick.'],
  ['Cache-line isolation', 'Ring head (offset 64) and tail (offset 128) indices are separated by 64-byte cache-line padding to eliminate false sharing.'],
  ['Binary header', '32-byte #[repr(C)] little-endian header with magic 0x434D4C59 ("CMLY"), version, msg_type, flags, payload_len, correlation_id, and epoch_gen.'],
  ['Epoch & teardown', 'Atomic epoch_gen increments on WorldUnloadEvent and onDisable(), dropping stale completions and closing Arena.ofShared() only after chromoly_join completes.']
];

const nativeTargets = [
  ['Windows x86_64', 'natives/windows-x86_64/chromoly_core.dll', 'Yes'],
  ['Linux x86_64', 'natives/linux-x86_64/libchromoly_core.so', 'Yes (ubuntu-22.04)'],
  ['Linux aarch64', 'natives/linux-aarch64/libchromoly_core.so', 'Host build / -PnativesDir'],
  ['macOS aarch64', 'natives/macos-aarch64/libchromoly_core.dylib', 'Host build / -PnativesDir'],
  ['macOS x86_64', 'natives/macos-x86_64/libchromoly_core.dylib', 'Host build / -PnativesDir']
];

export default function Chromoly() {
  const { entries: changelog } = useProjectChangelog(metadata.slug);

  return (
    <div className="grid gap-9 pt-7 lg:grid-cols-[minmax(0,1fr)_245px]">
      <div className="text-slate-300">
        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">Architecture overview</h2>
          <p className="mb-4 text-sm leading-7 text-slate-400">
            Chromoly offloads heavy compute off Paper&apos;s main tick thread with zero garbage-collection overhead.
            It targets Paper 1.21+ using pure Kotlin 2.1, Java 21 Foreign Function &amp; Memory (FFM), and a native Rust
            engine powered by <code className="font-mono text-[11px] text-slate-300">bytemuck</code> and{' '}
            <code className="font-mono text-[11px] text-slate-300">rayon</code>.
          </p>
          {architecturePoints.map(([name, detail]) => (
            <div className="grid gap-1 border-t border-line py-3 sm:grid-cols-[165px_1fr]" key={name}>
              <b className="font-mono text-[10px] text-amber-200">{name}</b>
              <span className="text-xs leading-6 text-slate-400">{detail}</span>
            </div>
          ))}
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">RaycastService &amp; benchmarks</h2>
          <p className="mb-3 text-sm leading-7 text-slate-400">
            <code className="font-mono text-[11px] text-slate-300">RaycastService</code> transfers flat 48-byte{' '}
            <code className="font-mono text-[11px] text-slate-300">RayInput</code> structs and 56-byte{' '}
            <code className="font-mono text-[11px] text-slate-300">EntityAabb</code> batches into disjoint off-heap slab
            partitions via bulk <code className="font-mono text-[11px] text-slate-300">MemorySegment.copy</code>,
            executes parallel raycasting in Rust via Rayon, and writes flat 48-byte{' '}
            <code className="font-mono text-[11px] text-slate-300">RayHit</code> results back into the slab.
          </p>
          <p className="text-xs leading-6 text-slate-400">
            Includes <code className="font-mono text-[11px] text-amber-200">/chromoly bench rays</code> and{' '}
            <code className="font-mono text-[11px] text-amber-200">/chromoly bench entities</code> subcommands for
            measuring off-thread throughput and parity.
          </p>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">Embedded native layout</h2>
          <div className="overflow-x-auto border border-line">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead className="bg-panel font-mono text-[9px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="p-3">Platform</th>
                  <th className="p-3">Embedded JAR Resource Path</th>
                  <th className="p-3">Release JAR</th>
                </tr>
              </thead>
              <tbody>
                {nativeTargets.map(([platform, resourcePath, releaseStatus]) => (
                  <tr className="border-t border-line" key={platform}>
                    <td className="p-3 text-slate-300">{platform}</td>
                    <td className="p-3 font-mono text-[10px] text-amber-200">{resourcePath}</td>
                    <td className="p-3 font-mono text-[10px] text-slate-400">{releaseStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">Changelog</h2>
          <LogList items={changelog} pageSize={12} />
        </section>
      </div>

      <aside className="grid content-start gap-3">
        <SideBox title="Repository">
          <a href={metadata.repository} target="_blank" rel="noreferrer">
            GitHub / Shadowstar2 ↗
          </a>
          <a href={metadata.repository + '/blob/main/README.md'} target="_blank" rel="noreferrer">
            Architecture &amp; setup ↗
          </a>
        </SideBox>
        <SideBox title="Built with">
          <span>Kotlin 2.1 · JDK 21 FFM</span>
          <span>Paper 1.21+</span>
          <span>Rust · bytemuck · rayon</span>
          <span>Gradle Shadow JAR</span>
        </SideBox>
      </aside>
    </div>
  );
}
