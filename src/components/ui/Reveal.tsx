import type { ElementType, ReactNode, CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Animasikan anak langsung satu per satu (CSS transition-delay bertingkat). */
  stagger?: boolean;
  delay?: number; // ms
  id?: string;
};

/** Reveal saat scroll: hanya menambah class, animasinya murni CSS (opacity + transform). */
export default function Reveal({ children, className = "", as: Tag = "div", stagger = false, delay = 0, id }: Props) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      id={id}
      className={`${stagger ? "reveal-stagger" : "reveal"} ${inView ? "is-visible" : ""} ${className}`}
      style={delay ? ({ "--delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
