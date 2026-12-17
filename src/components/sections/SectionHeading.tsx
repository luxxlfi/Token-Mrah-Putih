import { WordReveal, Reveal } from "@/components/ui";

type Props = { eyebrow: string; title: string; text?: string; align?: "left" | "center" };

export default function SectionHeading({ eyebrow, title, text, align = "left" }: Props) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <Reveal as="span" className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>
        {eyebrow}
      </Reveal>
      <WordReveal as="h2" text={title} step={50} className="h2 mt-4" />
      {text && (
        <Reveal as="p" delay={250} className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
          {text}
        </Reveal>
      )}
    </div>
  );
}
