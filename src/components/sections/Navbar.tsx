import { useEffect, useState } from "react";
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

  const close = () => setOpen(false);

  return (
    <header className="hero-in fixed inset-x-0 top-0 z-50" style={{ "--d": "200ms" } as React.CSSProperties}>
      <div className="container-x pt-4">
        <nav
          className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-[background-color,border-color,color,box-shadow] duration-500 ${
            scrolled ? "border-line bg-white/95 text-ink shadow-card" : "border-transparent bg-transparent text-white"
          }`}
        >
          <a href="#top" onClick={close} className="flex items-center gap-2.5">
            <img src="/coin-96.png" width={36} height={36} alt="" className="h-9 w-9" />
            <span className="text-sm font-bold tracking-tight">{site.name}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${scrolled ? "text-ink-soft hover:bg-merah-50 hover:text-merah-800" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <a href="#dokumen" className={scrolled ? "btn-primary !py-2.5" : "btn !py-2.5 bg-white text-ink hover:bg-merah-50"}>
              Whitepaper <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>

          <button className="grid h-10 w-10 place-items-center rounded-full md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? "x" : "menu"} />
          </button>
        </nav>

        {open && (
          <div className="card mt-2 p-2 md:hidden">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} onClick={close} className="block rounded-xl px-4 py-3 text-sm font-medium hover:bg-merah-50">
                {n.label}
              </a>
            ))}
            <a href="#dokumen" onClick={close} className="btn-primary mt-2 w-full">
              Whitepaper
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
