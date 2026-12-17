import { useRef, type MouseEvent, type ReactNode, type CSSProperties } from "react";

type Props = { children: ReactNode; className?: string; spotlightColor?: string };

/** Sorotan radial mengikuti kursor: hanya mengubah dua CSS variable saat mouse bergerak. */
export default function SpotlightCard({ children, className = "", spotlightColor }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`spotlight-card card ${className}`} style={spotlightColor ? ({ "--spotlight-color": spotlightColor } as CSSProperties) : undefined}>
      {children}
    </div>
  );
}
