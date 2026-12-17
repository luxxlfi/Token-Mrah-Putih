import type { CSSProperties } from "react";
import { utilities, emissionSchedule } from "@/content/site";
import { SpotlightCard, Reveal } from "@/components/ui";
import { useInView } from "@/hooks/useInView";
import Icon, { type IconName } from "@/components/Icon";
import SectionHeading from "./SectionHeading";

export default function HowItWorks() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const max = Math.max(...emissionSchedule);

  return (
    <section id="cara-kerja" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Cara kerja"
          title="Token mengalir dari atensi ke benefit, lalu dibakar."
          text="TMP bukan alat pembayaran. Token diperoleh dari reward atensi, dikunci untuk tier, dan dibakar saat ditukar benefit. Setiap langkah dibatasi plafon, kuota, dan masa tinjauan di kontrak."
        />

        <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {utilities.map((u) => (
            <SpotlightCard key={u.title} className="p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-merah-50 text-merah-700">
                <Icon name={u.icon as IconName} />
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight">{u.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{u.text}</p>
            </SpotlightCard>
          ))}
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <Reveal>
            <h3 className="text-xl font-bold tracking-tight">Jadwal emisi 10 tahun</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Kas emisi 125 miliar dibagikan dengan plafon per tahun yang dikunci di kontrak. Tahun pertama 25 miliar, turun sampai 4 miliar di tahun ke-10. Setelah itu reward berlanjut dari setoran buyback.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              <li className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-merah-700" /> Plafon per epoch dihitung kontrak, backend tidak bisa melebihinya.</li>
              <li className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-merah-700" /> Anggaran epoch yang tidak terpakai langsung dibakar.</li>
              <li className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-merah-700" /> Emisi hanya bisa diturunkan, tidak pernah dinaikkan.</li>
            </ul>
          </Reveal>

          <div ref={ref} className={`card p-6 ${inView ? "is-visible" : ""}`}>
            <div className="flex h-56 items-end gap-2 sm:gap-3">
              {emissionSchedule.map((v, i) => (
                <div key={i} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="font-mono text-[11px] text-ink-soft opacity-0 transition group-hover:opacity-100">{v} M</span>
                  <div
                    className="bar w-full rounded-t-md bg-gradient-to-t from-merah-800 to-merah-500 group-hover:from-merah-900 group-hover:to-merah-600"
                    style={{ height: `${(v / max) * 100}%`, "--d": `${i * 60}ms` } as CSSProperties}
                  />
                  <span className="font-mono text-[11px] text-ink-soft">T{i + 1}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-ink-soft">
              <span>miliar TMP per tahun</span>
              <span className="font-mono">Σ 125 M</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
