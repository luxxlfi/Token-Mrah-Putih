import { useState } from "react";
import { faq } from "@/content/site";
import { Reveal } from "@/components/ui";
import SectionHeading from "./SectionHeading";

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="card overflow-hidden">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded={open}>
        <span className="font-semibold tracking-tight">{q}</span>
        <span className={`relative h-5 w-5 shrink-0 text-merah-700 transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
          <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 rounded bg-current" />
          <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 rounded bg-current" />
        </span>
      </button>
      <div className="acc" data-open={open}>
        <div>
          <p className="px-6 pb-6 text-sm leading-relaxed text-ink-soft">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="FAQ" title="Pertanyaan yang paling sering ditanyakan." text="Jawaban singkat untuk hal yang biasanya ditanyakan pengguna, mitra, dan calon investor." />
        <Reveal stagger className="space-y-3">
          {faq.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
