import type { MetricItem } from "@/lib/caseStudies";

interface MetricPillProps {
  metric: MetricItem;
  size?: "sm" | "md";
}

export function MetricPill({ metric, size = "md" }: MetricPillProps) {
  return (
    <div className="flex flex-col items-center text-center px-4 py-3 rounded-xl border border-white/[0.07] bg-white/[0.03]">
      <span
        className={
          size === "md"
            ? "font-display text-xl font-extrabold text-primary tracking-tight"
            : "font-display text-base font-bold text-primary tracking-tight"
        }
      >
        {metric.value}
      </span>
      <span className="text-[0.65rem] text-white/40 uppercase tracking-[0.12em] mt-0.5 leading-tight">
        {metric.label}
      </span>
    </div>
  );
}
