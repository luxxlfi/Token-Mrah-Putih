import { securityPoints, testing, upgradeSteps } from "@/content/site";
import { Reveal, CountUp, WordReveal } from "@/components/ui";
import Icon, { type IconName } from "@/components/Icon";

const parseStat = (v: string) => {
  const clean = v.replace(/\./g, "");
  return /^\d+$/.test(clean) ? Number(clean) : null;
};

export default function Security() {
  return (
    <section id="keamanan" className="relative overflow-hidden bg-cream">
      <div className="container-x">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Kiri: pengantar + statistik (krem) */}
          <div className="py-20 sm:py-24 lg:py-28 lg:pr-12">
            <span className="block h-1 w-14 rounded-full bg-merah-700" aria-hidden />
            <Reveal as="span" className="eyebrow mt-6">Keamanan & tata kelola</Reveal>
            <WordReveal as="h2" text="Tidak ada satu kunci pun yang bisa menggerakkan dana sendirian." step={50} className="h2 mt-4" />
            <span className="mt-6 block h-1 w-20 rounded-full bg-merah-700" aria-hidden />
            <Reveal as="p" delay={200} className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Safe 4-dari-7 mengusulkan, timelock 72 jam mengeksekusi, guardian hanya bisa menekan saklar mati. Deployer kehilangan semua kuasa setelah genesis.
            </Reveal>

            <Reveal as="dl" stagger className="mt-10 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4">
              {testing.map((t) => {
                const n = parseStat(t.value);
                return (
                  <div key={t.label} className="card flex items-center gap-3 p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-merah-50 text-merah-700 ring-1 ring-inset ring-merah-100">
                      <Icon name={t.icon as IconName} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 border-l border-line pl-3">
                      <dt className="whitespace-nowrap font-mono text-2xl font-bold leading-none tracking-tight lg:text-xl xl:text-2xl">{n !== null ? <CountUp to={n} /> : t.value}</dt>
                      <dd className="mt-1.5 text-[11px] leading-snug text-ink-soft sm:text-xs">{t.label}</dd>
                    </div>
                  </div>
                );
              })}
            </Reveal>
            <p className="mt-4 max-w-xl text-xs leading-relaxed text-ink-soft/80">Angka dari pengujian internal. Review internal bukan pengganti audit eksternal, yang wajib sebelum mainnet.</p>
          </div>

          {/* Kanan: enam kartu keamanan (charcoal) */}
          <div className="relative flex flex-col justify-center py-16 text-white sm:py-20 lg:py-28 lg:pl-16">
            <div className="sec-dark" aria-hidden />
            <Reveal stagger className="relative grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {securityPoints.map((s) => (
                <div key={s.title} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-colors hover:border-merah-500/50 hover:bg-white/[0.08]">
                  <span className="text-merah-500">
                    <Icon name={s.icon as IconName} className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 text-[15px] font-bold leading-snug">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{s.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        {/* Bawah: prosedur upgrade modul */}
        <Reveal className="card my-16 flex flex-col gap-7 p-6 sm:p-8 lg:my-20 lg:flex-row lg:items-start lg:gap-12">
          <h3 className="text-lg font-bold tracking-tight lg:w-52 lg:shrink-0 lg:pt-0.5">Prosedur upgrade modul</h3>
          <ol className="relative grid flex-1 gap-6 lg:grid-cols-6 lg:gap-4">
            <span className="tl-line" aria-hidden />
            {upgradeSteps.map((s, i) => (
              <li key={s} className="relative min-h-7 pl-10 lg:pl-0 lg:pt-10">
                <span className="tl-dot" aria-hidden>{i + 1}</span>
                <p className="text-sm leading-snug text-ink">
                  <span className="sr-only">Langkah {i + 1}: </span>
                  {s}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
