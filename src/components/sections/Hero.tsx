import { useEffect, useRef } from "react";
import { site, heroStats } from "@/content/site";
import { WordReveal } from "@/components/ui";
import Icon from "@/components/Icon";

function Coin({ className, src }: { className: string; src: "coin-a" | "coin-b" }) {
  return (
    <div className={`coin ${className}`}>
      <img
        src={`/${src}.webp`}
        srcSet={`/${src}-360.webp 360w, /${src}.webp 640w`}
        sizes="(min-width: 1024px) 470px, 55vw"
        width={640}
        height={640}
        alt="Koin Token Merah Putih"
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const coins = useRef<HTMLDivElement>(null);

  // Parallax kursor: hanya mengubah 2 CSS variable, dibatasi 1x per frame, hanya untuk mouse.
  useEffect(() => {
    const el = ref.current;
    const c = coins.current;
    if (!el || !c) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let nx = 0;
    let ny = 0;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      nx = (e.clientX - r.left) / r.width - 0.5;
      ny = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          c.style.setProperty("--px", `${(nx * -26).toFixed(1)}px`);
          c.style.setProperty("--py", `${(ny * -18).toFixed(1)}px`);
          raf = 0;
        });
      }
    };
    el.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      el.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#070304] text-white">
      <div className="hero-glow absolute inset-0" aria-hidden />
      <div className="hero-stars absolute inset-0" aria-hidden />

      <div ref={coins} className="coins pointer-events-none absolute inset-0">
        <Coin className="coin-a" src="coin-a" />
        <Coin className="coin-b" src="coin-b" />
      </div>

      <div className="container-x relative z-10 mt-auto pb-10 pt-[58svh] sm:pb-14 lg:pt-40">
        <div className="hero-in mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-white/70" style={{ "--d": "500ms" } as React.CSSProperties}>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-merah-500 shadow-[0_0_0_4px_rgba(239,68,68,0.2)]" />
          <span className="truncate">
            {site.network} · {site.status.label.toLowerCase()}: {site.status.value.split(".")[0]}.
          </span>
        </div>

        <WordReveal
          as="h1"
          text="Token Merah Putih. Inti yang beku, utilitas yang tumbuh."
          step={55}
          delay={350}
          immediate
          className="max-w-4xl text-[2.6rem] font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:max-w-[54%] lg:text-[4.25rem] xl:text-[5rem]"
        />

        <div className="hero-in mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8" style={{ "--d": "950ms" } as React.CSSProperties}>
          <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base lg:max-w-sm">
            Pasokan tetap 300 miliar. Tanpa mint, owner, atau proxy. Semua fitur hidup di modul berversi yang diatur lewat multisig dan timelock 72 jam.
          </p>
          <div className="flex shrink-0 gap-3">
            <a href="#tokenomics" className="btn bg-white text-ink hover:bg-merah-50">
              Lihat tokenomics <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href="#cara-kerja" className="btn border border-white/15 text-white hover:border-white/40">
              Cara kerja
            </a>
          </div>
        </div>

        <dl className="hero-in mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-4" style={{ "--d": "1100ms" } as React.CSSProperties}>
          {heroStats.map((s) => (
            <div key={s.label}>
              <dt className="font-mono text-xl font-semibold tracking-tight sm:text-2xl">{s.value}</dt>
              <dd className="mt-0.5 text-[11px] leading-snug text-white/50 sm:text-xs">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
