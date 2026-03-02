import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/caseStudies";
import { MetricPill } from "./MetricPill";

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  const href = `/work/${study.slug}`;

  return (
    <article className="group relative flex flex-col h-full rounded-2xl border border-white/[0.08] bg-white/[0.025] hover:bg-white/[0.04] hover:border-white/[0.14] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-12px_rgba(0,150,136,0.12)] overflow-hidden select-none">
      {/* Visual mock — browser-frame style placeholder */}
      <div className="relative h-40 sm:h-44 bg-gradient-to-br from-white/[0.04] to-white/[0.01] border-b border-white/[0.06] flex-shrink-0 overflow-hidden">
        {/* Fake browser chrome bar */}
        <div className="absolute top-0 left-0 right-0 h-7 bg-white/[0.04] border-b border-white/[0.06] flex items-center px-3 gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/10" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
          <div className="ml-2 flex-1 h-3 rounded-sm bg-white/[0.05] max-w-[120px]" />
        </div>
        {/* Abstract UI mock */}
        <div className="absolute inset-0 top-7 p-4 flex flex-col gap-2">
          <div className="h-2.5 rounded-sm bg-primary/20 w-2/3" />
          <div className="h-2 rounded-sm bg-white/[0.06] w-4/5" />
          <div className="h-2 rounded-sm bg-white/[0.06] w-3/5" />
          <div className="flex gap-2 mt-2">
            <div className="h-6 w-16 rounded-md bg-primary/25" />
            <div className="h-6 w-12 rounded-md bg-white/[0.06]" />
          </div>
          <div className="mt-auto grid grid-cols-3 gap-2">
            <div className="h-5 rounded bg-white/[0.04]" />
            <div className="h-5 rounded bg-white/[0.04]" />
            <div className="h-5 rounded bg-white/[0.04]" />
          </div>
        </div>
        {/* Subtle corner glow */}
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary/[0.06] rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6 md:p-7 gap-5">
        {/* Title + subtitle */}
        <div>
          <h3 className="text-base font-semibold text-white/90 group-hover:text-white transition-colors duration-200 mb-1.5 leading-snug">
            {study.title}
          </h3>
          <p className="text-sm text-white/45 leading-relaxed">
            {study.subtitle}
          </p>
        </div>

        {/* Performance snapshot */}
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.2em] text-white/30 mb-2.5 font-medium">
            Performance Snapshot
          </p>
          <div className="grid grid-cols-3 gap-2">
            {study.snapshot.map((metric) => (
              <MetricPill key={metric.label} metric={metric} size="sm" />
            ))}
          </div>
        </div>

        {/* Challenge / Solution / Outcome */}
        <div className="space-y-2.5">
          {(
            [
              { key: "Challenge", value: study.challenge },
              { key: "Solution", value: study.solution },
              { key: "Outcome", value: study.outcome },
            ] as const
          ).map(({ key, value }) => (
            <div key={key} className="flex gap-4 items-start text-sm">
              <span className="flex-shrink-0 text-[0.65rem] uppercase tracking-[0.12em] text-primary/60 font-semibold w-16 min-w-[4rem] pt-[1px] leading-5">
                {key}
              </span>
              <span className="text-white/50 leading-relaxed flex-1 min-w-0">{value}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="text-[0.65rem] px-2.5 py-1 rounded-md border border-white/[0.08] text-white/35 tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA row */}
        <div className="flex items-center justify-between pt-1 border-t border-white/[0.06]">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded"
          >
            View case study
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/contact"
            className="text-xs text-white/30 hover:text-white/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20 rounded"
          >
            Get similar results
          </Link>
        </div>
      </div>
    </article>
  );
}
