import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui";
import Icon from "@/components/Icon";

/** 17 Agustus 00:00 WIB (UTC+7) berikutnya. */
function nextBurnDay(now = new Date()) {
  const year = now.getUTCFullYear();
  const mk = (y: number) => new Date(Date.UTC(y, 7, 16, 17, 0, 0)); // 17 Agu 00:00 WIB = 16 Agu 17:00 UTC
  const t = mk(year);
  return t.getTime() > now.getTime() ? t : mk(year + 1);
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function BurnDay() {
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0, year: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const target = nextBurnDay(now);
      const diff = Math.max(0, target.getTime() - now.getTime());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setLeft({ d, h, m, s, year: target.getUTCFullYear() });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-10">
      <div className="container-x">
        <Reveal className="card relative overflow-hidden p-8 sm:p-12">
          <Icon name="flame" className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 text-merah-700/5" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow">Hari Bakar</span>
              <h2 className="h2 mt-4">17 Agustus, setiap tahun, dibakar di depan publik.</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Lantai 25% buyback, 10% laba bersih, dan token investor yang tidak terjual dikumpulkan di BurnVault. Pada 17 Agustus WIB siapa pun boleh memicu pembakarannya.
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Menuju 17 Agustus {left.year}</div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {[
                  ["Hari", left.d],
                  ["Jam", left.h],
                  ["Menit", left.m],
                  ["Detik", left.s],
                ].map(([l, v]) => (
                  <div key={l as string} className="rounded-2xl bg-merah-700 p-3 text-center text-white">
                    <div className="font-mono text-3xl font-bold tabular-nums sm:text-4xl">{pad(v as number)}</div>
                    <div className="mt-1 text-[10px] uppercase tracking-widest text-white/70">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
