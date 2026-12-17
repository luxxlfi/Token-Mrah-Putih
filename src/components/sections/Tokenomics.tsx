import { useState, type CSSProperties } from "react";
import { allocationGroups, totalSupply, vesting, tokenFacts, type AllocationGroup } from "@/content/site";
import { Reveal, CountUp } from "@/components/ui";
import { useInView } from "@/hooks/useInView";
import { formatId } from "@/lib/format";
import Icon, { type IconName } from "@/components/Icon";

const R = 78;
const C = 2 * Math.PI * R;
const pct2 = (n: number) => formatId((n / totalSupply) * 100, 2) + "%";

function darken(hex: string, f = 0.55) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
  return `rgb(${r} ${g} ${b})`;
}

type Seg = { key: AllocationGroup["key"]; name: string; len: number; offset: number; color: string };

function buildSegments(): Seg[] {
  const segs: Seg[] = [];
  let offset = 0;
  for (const g of allocationGroups) {
    for (const p of g.parts) {
      const len = (p.amount / totalSupply) * C;
      segs.push({ key: g.key, name: p.name, len, offset, color: p.color });
      offset += len;
    }
  }
  return segs;
}

function Ring({ segs, visible, dy, faded }: { segs: Seg[]; visible: boolean; dy: number; faded?: boolean }) {
  return (
    <g transform={`translate(0 ${dy})`}>
      {segs.map((s, i) => (
        <circle
          key={s.name}
          className="seg"
          data-group={s.key}
          cx="100"
          cy="100"
          r={R}
          fill="none"
          stroke={faded ? darken(s.color) : s.color}
          strokeWidth="24"
          strokeDasharray={visible ? `${Math.max(s.len - 1.4, 0)} ${C}` : `0 ${C}`}
          strokeDashoffset={-s.offset}
          style={{ "--d": `${i * 70}ms` } as CSSProperties}
        />
      ))}
    </g>
  );
}

export default function Tokenomics() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [active, setActive] = useState<AllocationGroup["key"] | null>(null);
  const segs = buildSegments();

  return (
    <section id="tokenomics" className="tokenomics relative overflow-hidden bg-[#0a0608] py-24 text-white sm:py-32">
      <div className="tk-bg absolute inset-0" aria-hidden />

      <div className="container-x relative">
        {/* Judul */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="span" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            <span className="h-2 w-2 rounded-full bg-merah-500 shadow-[0_0_0_4px_rgba(239,68,68,0.25)]" /> Tokenomics
          </Reveal>
          <Reveal as="h2" delay={80} className="h2 mt-5 text-white">
            Memahami <span className="text-merah-500">Distribusi</span> <em className="font-semibold italic text-white/90">TMP</em>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-4 text-base text-white/60 sm:text-lg">
            Alokasi token yang transparan untuk ekosistem yang tumbuh. Total 300 miliar, dibagi sekali saat genesis, tidak pernah ditambah.
          </Reveal>
        </div>

        {/* Donut + kartu alokasi */}
        <div ref={ref} className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className={`donut relative mx-auto w-full max-w-[420px] ${inView ? "is-visible" : ""}`} data-active={active ?? ""}>
            {/* orbit: dua elips berputar pelan (transform saja) */}
            <div className="orbit orbit-1" aria-hidden />
            <div className="orbit orbit-2" aria-hidden />
            <div className="podium" aria-hidden />

            <svg viewBox="0 0 200 212" className="relative h-auto w-full">
              <g className="-rotate-90" style={{ transformOrigin: "100px 100px" }}>
                <circle cx="100" cy="112" r={R} fill="none" stroke="#1a0b0e" strokeWidth="24" />
                <Ring segs={segs} visible={inView} dy={12} faded />
                <Ring segs={segs} visible={inView} dy={9} faded />
                <Ring segs={segs} visible={inView} dy={6} faded />
                <Ring segs={segs} visible={inView} dy={3} faded />
                <circle cx="100" cy="100" r={R} fill="none" stroke="#2a1014" strokeWidth="24" />
                <Ring segs={segs} visible={inView} dy={0} />
              </g>
              <circle cx="100" cy="100" r={R - 13} fill="#0d0709" />
            </svg>

            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="font-mono text-5xl font-bold tracking-tight sm:text-6xl">
                  <CountUp to={totalSupply} />
                  <span className="text-3xl sm:text-4xl">B</span>
                </div>
                <div className="mt-1 text-lg font-semibold text-white/90">TMP</div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/50">Pasokan total</div>
              </div>
            </div>
          </div>

          <Reveal className="tk-card rounded-3xl border border-white/10 p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-merah-600/20 text-merah-400">
                  <Icon name="layers" />
                </span>
                <h3 className="text-lg font-bold sm:text-xl">Alokasi Token</h3>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">Draft · Diusulkan</span>
            </div>

            <ul className={`alloc mt-2 divide-y divide-white/[0.06] ${inView ? "is-visible" : ""}`} onMouseLeave={() => setActive(null)}>
              {allocationGroups.map((g, i) => (
                <li key={g.key} className="group py-5" onMouseEnter={() => setActive(g.key)} onFocus={() => setActive(g.key)} tabIndex={0}>
                  <div className="flex items-start gap-4">
                    <span className="mt-1.5 h-4 w-4 shrink-0 rounded-full shadow-[0_0_14px_var(--c)]" style={{ background: g.color, "--c": g.color } as CSSProperties} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="text-base font-bold sm:text-lg">{g.name}</h4>
                        <div className="text-right">
                          <div className="font-mono text-sm text-white/70">{formatId(g.amount)}B TMP</div>
                          <div className="font-mono text-xl font-bold" style={{ color: g.key === "tradable" ? "#e5e7eb" : "#ef4444" }}>{pct2(g.amount)}</div>
                        </div>
                      </div>
                      <p className="mt-0.5 text-sm text-white/55">{g.text}</p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                        <span
                          className="bar-fill block h-full rounded-full"
                          style={{ "--w": `${(g.amount / totalSupply) * 100}%`, "--d": `${300 + i * 150}ms`, background: `linear-gradient(90deg, ${darken(g.color, 0.8)}, ${g.color})` } as CSSProperties}
                        />
                      </div>
                      {g.parts.length > 1 && (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {g.parts.map((p) => (
                            <li key={p.name} className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-white/70">
                              <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.color }} />
                              {p.name} {formatId(p.amount)} M
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Fakta token */}
        <Reveal as="dl" stagger className="tk-card mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-3 lg:grid-cols-5">
          {tokenFacts.map((f) => (
            <div key={f.label} className="flex items-center gap-3 bg-white/[0.03] px-4 py-4 sm:px-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-300">
                <Icon name={f.icon as IconName} />
              </span>
              <div className="min-w-0">
                <dt className="text-[11px] uppercase tracking-wider text-white/45">{f.label}</dt>
                <dd className="text-sm font-bold leading-tight break-words">{f.value}</dd>
              </div>
            </div>
          ))}
        </Reveal>

        {/* Kalender vesting */}
        <Reveal className="mt-16">
          <h3 className="text-xl font-bold tracking-tight">Kalender vesting</h3>
          <p className="mt-1 text-sm text-white/55">Dihitung dari tanggal TGE yang dikunci lewat timelock. 1 bulan = 365/12 hari. Tidak ada yang bisa dipercepat.</p>
          <div className="tk-card mt-6 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="bg-merah-900/60 text-left">
                  <th className="px-5 py-3 font-semibold">Bucket</th>
                  <th className="px-5 py-3 font-semibold">Mulai cair</th>
                  <th className="px-5 py-3 font-semibold">Pola</th>
                  <th className="px-5 py-3 font-semibold">Selesai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {vesting.map((v) => (
                  <tr key={v.bucket} className="transition-colors hover:bg-white/[0.04]">
                    <td className="px-5 py-3 font-semibold">{v.bucket}</td>
                    <td className="px-5 py-3 font-mono text-xs text-white/80">{v.start}</td>
                    <td className="px-5 py-3 text-white/60">{v.pattern}</td>
                    <td className="px-5 py-3 font-mono text-xs text-white/80">{v.end}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
