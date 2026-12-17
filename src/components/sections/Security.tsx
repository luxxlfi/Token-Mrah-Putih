import { securityPoints, testing } from "@/content/site";
import { Reveal, CountUp } from "@/components/ui";
import Icon from "@/components/Icon";

const parseStat = (v: string) => {
  const clean = v.replace(/\./g, "");
  return /^\d+$/.test(clean) ? Number(clean) : null;
};

export default function Security() {
  return (
    <section id="keamanan" className="relative overflow-hidden bg-merah-950 py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(40% 40% at 95% 0%, rgb(185 28 28 / 0.35), transparent 70%), radial-gradient(35% 35% at 0% 100%, rgb(239 68 68 / 0.18), transparent 70%)" }} />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Reveal as="span" className="eyebrow !text-merah-300 before:!bg-merah-300">Keamanan & tata kelola</Reveal>
            <Reveal as="h2" delay={100} className="h2 mt-4">Tidak ada satu kunci pun yang bisa menggerakkan dana sendirian.</Reveal>
            <Reveal as="p" delay={200} className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
              Safe 4-dari-7 mengusulkan, timelock 72 jam mengeksekusi, guardian hanya bisa menekan saklar mati. Deployer kehilangan semua kuasa setelah genesis.
            </Reveal>

            <Reveal as="dl" stagger className="mt-10 grid grid-cols-2 gap-6">
              {testing.map((t) => {
                const n = parseStat(t.value);
                return (
                  <div key={t.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <dt className="font-mono text-3xl font-bold tracking-tight">{n !== null ? <CountUp to={n} /> : t.value}</dt>
                    <dd className="mt-1 text-xs leading-snug text-white/60">{t.label}</dd>
                  </div>
                );
              })}
            </Reveal>
            <p className="mt-4 text-xs text-white/50">Angka dari pengujian internal. Review internal bukan pengganti audit eksternal, yang wajib sebelum mainnet.</p>
          </div>

          <Reveal stagger className="grid gap-3 sm:grid-cols-2">
            {securityPoints.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-merah-400/40 hover:bg-white/[0.07]">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-merah-700/40 text-merah-200">
                  <Icon name="shield" className="h-4.5 w-4.5" />
                </div>
                <h3 className="mt-4 text-sm font-bold leading-snug">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/60">{s.text}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-16 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h3 className="text-lg font-bold">Prosedur upgrade modul</h3>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {["Tulis V2 dengan moduleId sama", "Audit, hash laporan wajib", "Safe usulkan registerModule", "Publik melihat 72 jam", "V2 aktif, modul lain ikut", "V1 pensiun, notifikasi ≥ 30 hari"].map((s, i) => (
              <li key={s}>
                <span className="font-mono text-xs text-merah-300">0{i + 1}</span>
                <p className="mt-1 text-sm leading-snug text-white/80">{s}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
