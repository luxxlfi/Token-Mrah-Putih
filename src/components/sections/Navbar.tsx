import { useEffect, useState, type CSSProperties } from "react";
import { navItems, site } from "@/content/site";
import Icon from "@/components/Icon";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobile: kunci scroll halaman, tutup dengan Escape, tutup bila layar melebar ke desktop.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = () => setOpen(false);
  const solid = scrolled || open;

  return (
    <header className="hero-in fixed inset-x-0 top-0 z-50" style={{ "--d": "200ms" } as CSSProperties}>
      {/* Latar penutup saat menu mobile terbuka: ketuk di luar untuk menutup */}
      {open && <button type="button" aria-label="Tutup menu" onClick={close} className="fixed inset-0 -z-10 bg-ink/40 lg:hidden" />}

      <div className="container-x pt-[max(1rem,env(safe-area-inset-top))]">
        <nav
          aria-label="Navigasi utama"
          className={`flex items-center justify-between rounded-full border py-2 pl-3 pr-2 transition-[background-color,border-color,color,box-shadow] duration-300 sm:py-2.5 sm:pl-4 sm:pr-3 ${
            solid ? "border-line bg-white/95 text-ink shadow-card" : "border-transparent bg-transparent text-white"
          }`}
        >
          <a href="#top" onClick={close} className="flex min-w-0 items-center gap-2.5 rounded-full py-1 pr-2">
            <img src="/coin-96.png" width={36} height={36} alt="" className="h-9 w-9 shrink-0" />
            <span className="truncate text-sm font-bold tracking-tight">{site.name}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${solid ? "text-ink-soft hover:bg-merah-50 hover:text-merah-800" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <a href="#dokumen" className={solid ? "btn-primary !py-2.5" : "btn !py-2.5 bg-white text-ink hover:bg-merah-50"}>
              Whitepaper <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <Icon name={open ? "x" : "menu"} className="h-6 w-6" />
          </button>
        </nav>

        <div
          id="menu-mobile"
          hidden={!open}
          className="menu-mobile card mt-2 max-h-[calc(100svh-6.5rem)] overflow-y-auto p-2 lg:!hidden"
        >
          <ul>
            {navItems.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={close} className="flex min-h-12 items-center rounded-xl px-4 text-[15px] font-medium text-ink active:bg-merah-50">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#dokumen" onClick={close} className="btn-primary mt-2 w-full">
            Whitepaper <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
