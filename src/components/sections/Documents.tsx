import { documents, site } from "@/content/site";
import { SpotlightCard, Reveal } from "@/components/ui";
import Icon from "@/components/Icon";
import SectionHeading from "./SectionHeading";

export default function Documents() {
  return (
    <section id="dokumen" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Dokumen & alamat kontrak" title="Semua yang perlu dibaca sebelum ikut." align="center" />

        <Reveal stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {documents.map((d) => (
            <a key={d.title} href={d.href} className="group block">
              <SpotlightCard className="h-full p-6">
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-merah-50 text-merah-700">
                    <Icon name="doc" />
                  </div>
                  <span className="rounded-full bg-cream px-2.5 py-1 font-mono text-[11px] text-ink-soft">{d.badge}</span>
                </div>
                <h3 className="mt-5 font-bold tracking-tight group-hover:text-merah-800">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-merah-700">
                  Buka <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </SpotlightCard>
            </a>
          ))}
        </Reveal>

        <Reveal className="card mt-8 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Alamat kontrak TMPToken</div>
            <div className="mt-1 font-mono text-sm">
              {site.contractAddress ?? <span className="text-ink-soft">Belum di-deploy ke jaringan publik. Alamat resmi hanya akan diumumkan di halaman ini.</span>}
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
            <Icon name="lock" className="h-3.5 w-3.5" /> Waspada token palsu bernama TMP
          </span>
        </Reveal>
      </div>
    </section>
  );
}
