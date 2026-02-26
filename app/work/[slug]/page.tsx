import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricPill } from "@/components/work/MetricPill";
import { caseStudies, getCaseStudyBySlug } from "@/lib/caseStudies";
import { siteConfig } from "@/config/siteConfig";

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return {
    title: `${study.title} | ${siteConfig.brand.name}`,
    description: study.subtitle,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) notFound();

  return (
    <div className="flex flex-col">

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-24">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-primary/[0.05] rounded-full blur-[100px]" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All projects
          </Link>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="text-[0.65rem] px-2.5 py-1 rounded-md border border-white/[0.08] text-white/35 tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.05] text-white mb-5">
              {study.title}
            </h1>
            <p className="text-base md:text-lg text-white/55 leading-relaxed">
              {study.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Performance snapshot */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/30 mb-5 font-medium">
            Performance Snapshot
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-3 max-w-lg">
            {study.snapshot.map((metric) => (
              <MetricPill key={metric.label} metric={metric} size="md" />
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8" />

      {/* Problem & Goals */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Challenge */}
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-5 font-medium">
                The Problem
              </p>
              <div className="space-y-5">
                {(
                  [
                    { label: "Challenge", value: study.challenge },
                    { label: "Solution", value: study.solution },
                    { label: "Outcome", value: study.outcome },
                  ] as const
                ).map(({ label, value }) => (
                  <div key={label} className="flex gap-4">
                    <div className="flex-shrink-0 w-[72px] pt-0.5">
                      <span className="text-[0.65rem] uppercase tracking-[0.12em] text-primary/60 font-semibold">
                        {label}
                      </span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Goals */}
            {study.goals && study.goals.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-5 font-medium">
                  Goals
                </p>
                <ul className="space-y-3">
                  {study.goals.map((goal) => (
                    <li key={goal} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-primary/60 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-white/55 leading-relaxed">{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="section-divider mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8" />

      {/* What we did */}
      {study.whatWeDid && study.whatWeDid.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-8 font-medium">
              What We Did
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
              {study.whatWeDid.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]"
                >
                  <span className="text-[0.6rem] font-mono text-primary/40 pt-0.5 flex-shrink-0 w-5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-white/55 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="section-divider mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8" />

      {/* CTA */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-5 font-medium">
              Get Similar Results
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white mb-5">
              Ready to build something that performs?
            </h2>
            <p className="text-sm text-white/45 mb-8 leading-relaxed">
              Request a free audit and we&apos;ll identify the biggest opportunities on your site.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium transition-all duration-300 hover:scale-[1.02] px-7 py-4 text-sm font-semibold"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Get a free audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-xl border-white/[0.1] bg-transparent hover:bg-white/[0.04] text-white/60 hover:text-white transition-all duration-300 px-7 py-4 text-sm"
              >
                <Link href="/work">
                  View all projects
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
