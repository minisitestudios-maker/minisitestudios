import { siteConfig } from "@/config/siteConfig";

interface MetricItem {
  value: string;
  label: string;
}

interface MetricsProps {
  items?: MetricItem[];
}

export function Metrics({ items }: MetricsProps = {}) {
  const metricsItems = items ?? ("metrics" in siteConfig ? siteConfig.metrics : []);

  if (metricsItems.length === 0) return null;

  return (
    <section
      className="py-20 md:py-24 relative overflow-hidden"
      aria-label="Results and impact metrics"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/[0.06]">
          {metricsItems.map((metric, i) => (
            <div
              key={metric.label}
              className="group text-center md:px-10 first:md:pl-0 last:md:pr-0 cursor-default"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <p className="font-display text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold tracking-tight text-primary mb-2 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:brightness-110">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-white/40 uppercase tracking-[0.15em] font-medium leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
