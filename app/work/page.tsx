import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyCarousel } from "@/components/work/CaseStudyCarousel";
import { caseStudies } from "@/lib/caseStudies";
import { siteConfig } from "@/config/siteConfig";

export const metadata = {
  title: `Performance Projects | ${siteConfig.brand.name}`,
  description:
    "Case studies in custom web development, SEO, and conversion engineering. Real outcomes, no filler.",
};

const processSteps = [
  { step: "01", title: "Audit", desc: "Full technical and conversion audit of your current setup." },
  { step: "02", title: "Strategy", desc: "A focused scope tied to measurable outcomes — not deliverables." },
  { step: "03", title: "Build", desc: "Custom-coded, performance-first. No templates, no bloat." },
  { step: "04", title: "Launch", desc: "Tracking, analytics, and monitoring configured from day one." },
  { step: "05", title: "Scale", desc: "Iterative improvements driven by data, not guesswork." },
];

export default function WorkPage() {
  return (
    <div className="flex flex-col">

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-24">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-primary/[0.05] rounded-full blur-[100px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[320px] h-[320px] bg-accent/[0.03] rounded-full blur-[80px]" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-5 font-medium">
              Our Work
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] text-white mb-6">
              Performance<br />
              <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-base md:text-lg text-white/50 leading-relaxed max-w-xl">
              Custom-coded websites and SEO builds engineered around measurable outcomes. No case study fluff — just what we built, why, and what happened.
            </p>
          </div>
        </div>
      </section>

      {/* Carousel section */}
      <section className="py-20 md:py-24 relative" aria-labelledby="carousel-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-3 font-medium">
                Case Studies
              </p>
              <h2 id="carousel-heading" className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white">
                What we&apos;ve built
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="self-start sm:self-auto rounded-xl border-white/[0.1] bg-transparent hover:bg-white/[0.04] hover:border-white/[0.15] text-white/60 hover:text-white transition-all duration-300 shrink-0"
            >
              <Link href="/contact" className="flex items-center gap-2">
                Start your project
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <CaseStudyCarousel studies={caseStudies} />
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8" />

      {/* Process strip */}
      <section className="py-20 md:py-24" aria-labelledby="process-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-3 font-medium">
              Methodology
            </p>
            <h2 id="process-heading" className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white">
              How we build results
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((p) => (
              <div
                key={p.step}
                className="p-5 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-200"
              >
                <span className="text-[0.65rem] font-mono text-primary/50 tracking-wider block mb-3">
                  {p.step}
                </span>
                <h3 className="text-sm font-semibold text-white/85 mb-1.5">{p.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8" />

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-5 font-medium">
              Ready to start?
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-5">
              Let&apos;s engineer your results.
            </h2>
            <p className="text-base text-white/50 mb-8 leading-relaxed">
              Request a proposal or book a free strategy call. We&apos;ll scope your project around outcomes, not hours.
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium transition-all duration-300 hover:scale-[1.02] px-8 py-5 text-base font-semibold"
            >
              <Link href="/contact" className="flex items-center gap-2">
                Request Proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
