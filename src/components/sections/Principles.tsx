import { principles } from "@/content/site";
import { SpotlightCard, Reveal } from "@/components/ui";
import SectionHeading from "./SectionHeading";

export default function Principles() {
  return (
    <section id="tentang" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Tentang TMP"
          title="Empat lapisan, satu prinsip: yang memegang uang tidak boleh berubah."
          text="Sistem disusun supaya jaminan kepada publik (pasokan, jadwal vesting, treasury) terkunci selamanya, sementara fitur bisa terus berkembang lewat modul yang diaudit dan didaftarkan secara terbuka."
        />

        <Reveal stagger className="mt-14 grid gap-5 md:grid-cols-2">
          {principles.map((p, i) => (
            <SpotlightCard key={p.title} className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="font-mono text-xs text-ink-soft/60">0{i + 1}</div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    p.badge.startsWith("tidak") ? "bg-merah-50 text-merah-800" : p.badge.startsWith("bisa") ? "bg-emerald-50 text-emerald-800" : "bg-sky-50 text-sky-800"
                  }`}
                >
                  {p.badge}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {p.items.map((it) => (
                  <li key={it} className="rounded-md border border-line bg-cream px-2 py-1 font-mono text-[11px] text-ink-soft">
                    {it}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
