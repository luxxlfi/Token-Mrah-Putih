import { useMemo, type CSSProperties, type ElementType } from "react";
import { useInView } from "@/hooks/useInView";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** ms antar kata */
  step?: number;
  /** tanpa observer: langsung animasi saat mount (hero) */
  immediate?: boolean;
  delay?: number;
};

/** Pengganti SplitText: tiap kata jadi span dengan delay CSS bertingkat. Tidak ada JS per frame. */
export default function WordReveal({ text, as: Tag = "p", className = "", step = 45, immediate = false, delay = 0 }: Props) {
  const { ref, inView } = useInView<HTMLElement>();
  const words = useMemo(() => text.split(" "), [text]);
  const visible = immediate || inView;
  return (
    <Tag ref={ref} className={`word-reveal ${visible ? "is-visible" : ""} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <span className="wr-word">
            <span className="wr-inner" style={{ "--d": `${delay + i * step}ms` } as CSSProperties}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
