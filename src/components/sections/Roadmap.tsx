import { roadmap, type RoadmapStatus } from "@/content/site";
import { useInView } from "@/hooks/useInView";
import { Reveal } from "@/components/ui";
import Icon from "@/components/Icon";
import SectionHeading from "./SectionHeading";

const statusStyle: Record<RoadmapStatus, { dot: string; label: string; pill: string }> = {
  selesai: { dot: "bg-merah-700 ring-merah-200", label: "Selesai", pill: "bg-merah-50 text-merah-800" },
  berjalan: { dot: "bg-amber-500 ring-amber-200 animate-pulse", label: "Berikutnya", pill: "bg-amber-50 text-amber-800" },
  rencana: { dot: "bg-white ring-line border border-line", label: "Rencana", pill: "bg-cream text-ink-soft" },
};

export default function Roadmap() {
  const { ref, inView } = useInView<HTMLOListElement>("0px 0px -20% 0px");

  return (
    <section id="roadmap" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Roadmap"
          title="Urutan wajib: testnet, dua audit, baru mainnet."
          text="Kontrak inti tidak bisa ditambal setelah dipasang di mainnet. Karena itu urutan tahap tidak dilompati."
        />

        <ol ref={ref} className={`relative mt-14 space-y-6 pl-10 ${inView ? "is-visible" : ""}`}>
          <span className="absolute left-[15px] top-2 bottom-2 w-px bg-line" aria-hidden />
          <span className="rm-line absolute left-[15px] top-2 bottom-2 w-px bg-merah-700" aria-hidden />

          {roadmap.map((r, i) => {
            const st = statusStyle[r.status];
            return (
              <Reveal as="li" key={r.title} delay={i * 90} className="relative">
                <span className="absolute -left-10 top-5 grid h-[31px] w-[31px] place-items-center rounded-full bg-cream">
                  <span className={`h-3.5 w-3.5 rounded-full ring-4 ${st.dot}`} />
                </span>
                <div className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-6">
                  <div className="w-24 shrink-0 font-mono text-xs text-ink-soft">{r.stage}</div>
                  <div className="flex-1">
                    <h3 className="font-bold tracking-tight">{r.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{r.text}</p>
                  </div>
                  <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${st.pill}`}>
                    {r.status === "selesai" && <Icon name="check" className="h-3 w-3" />}
                    {st.label}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
