import { useState, type CSSProperties } from "react";
import { allocationGroups, totalSupply, vesting, tokenFacts, distributionNotes, vestingNotes, type AllocationGroup } from "@/content/site";
import { Reveal, CountUp } from "@/components/ui";
import { useInView } from "@/hooks/useInView";
import { formatId } from "@/lib/format";
import Icon, { type IconName } from "@/components/Icon";
import SectionHeading from "./SectionHeading";

const R = 80;
const C = 2 * Math.PI * R;
const GAP = 2.5; // celah kecil antarsektor (satuan viewBox)
const pct2 = (n: number) => formatId((n / totalSupply) * 100, 2) + "%";

/** Lencana huruf blok (A/B/C) seperti di Tabel 10: pembeda selain warna. */
function Badge({ label, color, light }: { label: string; color: string; light?: boolean }) {
  return (
    <span
      className="grid h-6 w-6 shrink-0 place-items-center rounded-md font-mono text-[11px] font-bold"
      style={{ background: color, color: light ? "#0f0a0a" : "#fff" }}
      aria-hidden
    >
      {label}
    </span>
  );
}

export default function Tokenomics() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [active, setActive] = useState<AllocationGroup["key"] | null>(null);

  let offset = 0;
  const sectors = allocationGroups.map((g) => {
    const len = (g.amount / totalSupply) * C;
    const sec = { ...g, len, offset };
    offset += len;
    return sec;
  });

  return (
    <section id="tokenomics" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Tokenomics"
          title="300 miliar TMP, dibagi sekali, tidak pernah ditambah."
          text="Pasokan dibagi tiga blok sesuai Tabel 10 whitepaper: pool reward 140, diperdagangkan 100, pengembang 60. Setiap sub-alokasi disimpan di kontrak pemegang dana yang berbeda. Angka dalam miliar TMP (M)."
        />

        <div ref={ref} className="mt-14 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Donut */}
          <div className="donut mx-auto w-full max-w-[380px] lg:sticky lg:top-28" data-active={active ?? ""}>
            <div className="relative">
              <svg viewBox="0 0 200 200" className="h-auto w-full" role="img" aria-label="Diagram alokasi Tabel 10: A. Pool reward 46,67%, B. Diperdagangkan 33,33%, C. Pengembang 20,00%">
                <g className="-rotate-90" style={{ transformOrigin: "100px 100px" }}>
                  <circle cx="100" cy="100" r={R} fill="none" stroke="#f3eaea" strokeWidth="26" />
                  {sectors.map((s, i) => (
                    <circle
                      key={s.key}
                      className="seg"
                      data-group={s.key}
                      cx="100"
                      cy="100"
                      r={R}
                      fill="none"
                      stroke={s.color}
                      strokeWidth="26"
                      strokeDasharray={inView ? `${Math.max(s.len - GAP, 0)} ${C}` : `0 ${C}`}
                      strokeDashoffset={-(s.offset + GAP / 2)}
                      style={{ "--d": `${i * 120}ms` } as CSSProperties}
                    />
                  ))}
                </g>
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <div className="font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
                    <CountUp to={totalSupply} /> <span className="text-xl font-medium text-ink-soft sm:text-2xl">miliar</span>
                  </div>
                  <div className="mt-0.5 text-sm font-semibold">TMP</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-soft">Pasokan total</div>
                </div>
              </div>
            </div>

            {/* Legenda: selalu tampil, bernomor */}
            <ol className="mt-6 space-y-2">
              {allocationGroups.map((g) => (
                <li key={g.key} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2.5">
                    <Badge label={g.label} color={g.color} light={g.key === "tradable"} />
                    <span className="font-semibold">{g.name}</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-ink-soft">
                    {formatId(g.amount)} M · {pct2(g.amount)}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Kartu alokasi: Tabel 10 lengkap */}
          <Reveal className="card">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-5 py-4 sm:px-6">
              <div>
                <h3 className="text-base font-bold sm:text-lg">Tabel 10. Alokasi dan sub-alokasi</h3>
                <p className="mt-0.5 text-xs text-ink-soft">140 + 100 + 60 = 300 miliar TMP</p>
              </div>
              <span className="rounded-full border border-line bg-cream px-2.5 py-1 text-[11px] font-semibold text-ink-soft">Terpasang di kontrak · belum diaudit</span>
            </div>

            <ol className={`alloc divide-y divide-line ${inView ? "is-visible" : ""}`} data-active={active ?? ""} onMouseLeave={() => setActive(null)} onBlur={() => setActive(null)}>
              {allocationGroups.map((g, i) => (
                <li key={g.key} data-group={g.key} className="px-5 py-5 sm:px-6" onMouseEnter={() => setActive(g.key)} onFocus={() => setActive(g.key)} tabIndex={0}>
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <div className="flex items-center gap-2.5">
                      <Badge label={g.label} color={g.color} light={g.key === "tradable"} />
                      <h4 className="text-base font-bold">{g.name}</h4>
                    </div>
                    <div className="flex items-baseline gap-3 font-mono tabular-nums">
                      <span className="text-sm text-ink-soft">{formatId(g.amount)} M TMP</span>
                      <span className="text-lg font-semibold">{pct2(g.amount)}</span>
                    </div>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{g.text}</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream ring-1 ring-inset ring-line" role="progressbar" aria-valuenow={Math.round((g.amount / totalSupply) * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={`${g.name} ${pct2(g.amount)}`}>
                    <span className="bar-fill block h-full rounded-full" style={{ "--w": `${(g.amount / totalSupply) * 100}%`, "--d": `${200 + i * 120}ms`, background: g.color } as CSSProperties} />
                  </div>

                  {/* Sub-alokasi: nama, kontrak penyimpan, jumlah, persen */}
                  <table className="mt-4 w-full text-sm">
                    <thead className="sr-only">
                      <tr>
                        <th>Sub-alokasi</th>
                        <th>Disimpan di</th>
                        <th>Jumlah</th>
                        <th>Persen</th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.parts.map((p) => (
                        <tr key={p.name} className="border-t border-line/70 first:border-t-0">
                          <td className="py-2 pr-3">
                            <span className="flex items-start gap-2">
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm" style={{ background: p.color }} aria-hidden />
                              <span className="min-w-0">
                                <span className="block font-medium leading-snug">{p.name}</span>
                                <span className="block font-mono text-[11px] leading-snug text-ink-soft sm:hidden">{p.storage}</span>
                              </span>
                            </span>
                          </td>
                          <td className="hidden py-2 pr-3 font-mono text-xs text-ink-soft sm:table-cell">{p.storage}</td>
                          <td className="py-2 pr-3 text-right font-mono text-xs tabular-nums whitespace-nowrap">{formatId(p.amount)} M</td>
                          <td className="py-2 text-right font-mono text-xs tabular-nums whitespace-nowrap text-ink-soft">{pct2(p.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </li>
              ))}
            </ol>

            <ul className="space-y-1.5 border-t border-line bg-cream/60 px-5 py-4 text-xs leading-relaxed text-ink-soft sm:px-6">
              {distributionNotes.map((n) => (
                <li key={n} className="flex gap-2">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-merah-700" aria-hidden />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Fakta token */}
        <Reveal as="dl" stagger className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {tokenFacts.map((f) => (
            <div key={f.label} className="flex items-center gap-3 rounded-xl border border-line bg-cream px-4 py-3.5 last:col-span-2 sm:last:col-span-1">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-merah-700 ring-1 ring-line">
                <Icon name={f.icon as IconName} className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <dt className="text-[11px] uppercase tracking-wider text-ink-soft">{f.label}</dt>
                <dd className="text-sm font-bold leading-tight">
                  {f.value.split(" ").map((w, j) => (
                    <span key={j} className="inline-block whitespace-nowrap">
                      {w}
                      {j < f.value.split(" ").length - 1 ? "\u00A0" : ""}
                    </span>
                  ))}
                </dd>
              </div>
            </div>
          ))}
        </Reveal>

        {/* Kalender vesting */}
        <Reveal className="mt-16">
          <h3 className="text-xl font-bold tracking-tight">Tabel 16. Kalender vesting</h3>
          <p className="mt-1 text-sm text-ink-soft">Dihitung dari tanggal TGE. Jadwal setiap bucket dikunci di kontrak dan tidak dapat dipercepat.</p>
          <div className="card mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-line bg-cream text-left">
                  <th className="px-5 py-3 font-semibold">Bucket</th>
                  <th className="px-5 py-3 font-semibold">Mulai cair</th>
                  <th className="px-5 py-3 font-semibold">Pola</th>
                  <th className="px-5 py-3 font-semibold">Selesai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {vesting.map((v) => (
                  <tr key={v.bucket} className="transition-colors hover:bg-merah-50/50">
                    <td className="px-5 py-3 font-semibold">{v.bucket}</td>
                    <td className="px-5 py-3 font-mono text-xs">{v.start}</td>
                    <td className="px-5 py-3 text-ink-soft">{v.pattern}</td>
                    <td className="px-5 py-3 font-mono text-xs">{v.end}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-ink-soft">
            {vestingNotes.map((n) => (
              <li key={n} className="flex gap-2">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-merah-700" aria-hidden />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
