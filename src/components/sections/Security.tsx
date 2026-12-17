import { securityPoints, testing, upgradeSteps } from "@/content/site";
import { Reveal, CountUp, WordReveal } from "@/components/ui";
import Icon, { type IconName } from "@/components/Icon";

const parseStat = (v: string) => {
  const clean = v.replace(/\./g, "");
  return /^\d+$/.test(clean) ? Number(clean) : null;
};

export default function Security() {
  return (
    <section id="keamanan" className="relative overflow-hidden bg-[#f6f1ea]">
      <div className="container-x">
        {/* Atas: dua kolom */}
        <div className="grid lg:grid-cols-[38.5%_61.5%]">
          {/* Kiri: pengantar + statistik */}
          <div className="flex flex-col justify-between gap-6 py-9 lg:pr-7">
            <div className="flex flex-col gap-3.5">
              <span className="block h-[3px] w-[30px] rounded-sm bg-merah-700" aria-hidden />
              <Reveal as="p" className="text-[12.5px] font-bold uppercase leading-tight tracking-[0.14em] text-merah-700">Keamanan & tata kelola</Reveal>
              <WordReveal as="h2" text="Tidak ada satu kunci pun yang bisa menggerakkan dana sendirian." step={40} className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#14161a] sm:text-[32px]" />
              <span className="my-0.5 block h-[3.5px] w-12 rounded-sm bg-merah-700" aria-hidden />
              <Reveal as="p" delay={150} className="text-[13.5px] leading-[1.56] text-[#373b42]">
                Safe 4-dari-7 mengusulkan, timelock 72 jam mengeksekusi, guardian hanya bisa menekan saklar mati. Deployer kehilangan semua kuasa setelah genesis.
              </Reveal>
            </div>

            <div>
              <Reveal as="dl" stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {testing.map((t) => {
                  const n = parseStat(t.value);
                  return (
                    <div key={t.label} className="flex items-center gap-3 rounded-[10px] border border-[#e2d9ce] bg-[#faf7f2] p-3.5">
                      <Icon name={t.icon as IconName} className="h-7 w-7 shrink-0 text-merah-700" />
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <dt className="whitespace-nowrap text-[21px] font-bold leading-[1.15] tracking-[-0.01em] text-[#14161a] tabular-nums">{n !== null ? <CountUp to={n} /> : t.value}</dt>
                        <dd className="text-[11.5px] font-medium leading-[1.32] text-[#373b42]">{t.label}</dd>
                      </div>
                    </div>
                  );
                })}
              </Reveal>
              <p className="mt-3 text-[11px] leading-snug text-[#373b42]/80">Angka dari pengujian internal. Review internal bukan pengganti audit eksternal, yang wajib sebelum mainnet.</p>
            </div>
          </div>

          {/* Kanan: panel gelap + enam kartu */}
          <div className="sec-panel relative flex items-center py-8 text-white lg:py-9 lg:pl-[58px] lg:pr-9">
            <Reveal stagger className="relative grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {securityPoints.map((s) => (
                <article key={s.title} className="flex flex-col gap-2.5 rounded-[10px] border border-[#2b303a] bg-[#171a20] px-[18px] py-5 transition-colors hover:border-merah-500/50">
                  <Icon name={s.icon as IconName} className="h-7 w-7 shrink-0 text-[#e53935]" />
                  <h3 className="text-[15px] font-bold leading-[1.28] tracking-[-0.01em]">{s.title}</h3>
                  <p className="text-[12.5px] leading-[1.48] text-[#c5c9d2]">{s.text}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </div>

        {/* Bawah: prosedur upgrade modul */}
        <Reveal className="mb-7 mt-5 flex flex-col items-start gap-5 rounded-xl border border-[#e2d9ce] bg-[#faf7f2] px-5 py-[18px] sm:px-[26px] lg:flex-row lg:items-center lg:gap-7">
          <h3 className="shrink-0 whitespace-nowrap text-[16.5px] font-bold tracking-[-0.01em] text-[#14161a]">Prosedur upgrade modul</h3>
          <ol className="grid w-full flex-1 grid-cols-2 gap-x-3 gap-y-[18px] sm:grid-cols-3 lg:grid-cols-6 lg:gap-3">
            {upgradeSteps.map((s, i) => (
              <li key={s} className="step relative flex flex-col items-start gap-2">
                <span className="relative z-10 grid h-6 w-6 place-items-center rounded-full bg-merah-700 text-xs font-bold text-white tabular-nums" aria-hidden>{i + 1}</span>
                <p className="pr-1 text-xs font-medium leading-[1.32] text-[#14161a]">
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
