import { siteConfig } from "@/config/siteConfig";
import type { ProcessStep } from "@/config/siteConfig";

interface ProcessProps {
  steps?: ProcessStep[];
}

export function Process({ steps }: ProcessProps = {}) {
  const items = steps ?? siteConfig.process;

  return (
    <section className="py-24 md:py-28 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
            Process
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            How We <span className="text-gradient">Work</span>
          </h2>
        </div>

        <div className="max-w-3xl space-y-0">
          {items.map((step, i) => (
            <div
              key={step.step}
              className="relative flex gap-8 pb-10 last:pb-0"
            >
              {/* Vertical connector line */}
              {i < items.length - 1 && (
                <div className="absolute left-[1.4375rem] top-12 bottom-0 w-px bg-white/[0.06]" aria-hidden="true" />
              )}

              {/* Step number */}
              <div className="flex-shrink-0 w-[2.875rem] h-[2.875rem] rounded-full border border-white/[0.1] bg-white/[0.03] flex items-center justify-center z-10">
                <span className="text-xs font-mono font-semibold text-primary/70">
                  {String(step.step).padStart(2, "0")}
                </span>
              </div>

              <div className="flex-1 pt-2.5">
                <h3 className="text-base font-semibold text-white/90 mb-2">{step.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed mb-3">
                  {step.description}
                </p>
                {step.details && step.details.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {step.details.map((d) => (
                      <span
                        key={d}
                        className="text-xs text-white/30 border border-white/[0.06] rounded-md px-2.5 py-1"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
