import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";

type Props = { to: number; decimals?: number; prefix?: string; suffix?: string; className?: string };

export default function CountUp({ to, decimals = 0, prefix = "", suffix = "", className = "" }: Props) {
  const { ref, inView } = useInView<HTMLSpanElement>("0px 0px -5% 0px");
  const v = useCountUp(to, inView);
  const fmt = new Intl.NumberFormat("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className={className}>
      {prefix + fmt.format(v) + suffix}
    </span>
  );
}
