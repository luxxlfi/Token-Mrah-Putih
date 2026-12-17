import { navItems, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/coin-96.png" width={36} height={36} alt="" className="h-9 w-9 drop-shadow-sm" />
              <span className="font-bold tracking-tight">{site.name}</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">{site.tagline}</p>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-ink-soft/70">
              Halaman ini bukan nasihat investasi dan bukan penawaran efek. Smart contract TMP belum diaudit eksternal dan belum di-deploy ke jaringan publik. Tidak ada penjualan token sebelum tahapan roadmap selesai. Semua angka mengacu pada Whitepaper TMP Draft v1.0 dan dapat berubah.
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Navigasi</div>
            <ul className="mt-4 space-y-2 text-sm">
              {navItems.map((n) => (
                <li key={n.href}><a href={n.href} className="text-ink-soft hover:text-merah-800">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Tautan</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href={site.links.github} className="text-ink-soft hover:text-merah-800">GitHub</a></li>
              <li><a href={site.links.telegram} className="text-ink-soft hover:text-merah-800">Telegram</a></li>
              <li><a href={site.links.x} className="text-ink-soft hover:text-merah-800">X / Twitter</a></li>
              <li><a href={site.links.explorer} target="_blank" rel="noreferrer" className="text-ink-soft hover:text-merah-800">BscScan Testnet</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-soft/70 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Token Merah Putih. {site.network}.</span>
          <span className="font-mono">Pasokan 300.000.000.000 TMP · 18 desimal</span>
        </div>
      </div>
    </footer>
  );
}
