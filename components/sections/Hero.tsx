import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface HeroProps {
  tagline?: string;
  headline?: string;
  subheadline?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  trustSignals?: string[];
}

export function Hero({
  tagline,
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  trustSignals,
}: HeroProps = {}) {
  const config = siteConfig.hero;

  const t = tagline ?? "Results-Driven Web Development & SEO";
  const h = headline ?? "Websites that convert.";
  const s =
    subheadline ??
    "Custom-coded, fast, SEO-first websites built to turn visitors into leads and sales. No templates. No fluff. Just results.";
  const cta1 = ctaPrimary ?? config.ctaPrimary;
  const cta2 = ctaSecondary ?? config.ctaSecondary;
  const signals = trustSignals ?? config.trustSignals;

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 hero-vignette" />
      <div className="absolute inset-0 hero-noise" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-28 pb-24 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32">
        <div className="mx-auto max-w-3xl text-center md:text-left space-y-8">

          {/* Badge */}
          <div className="animate-fade-in-up opacity-0 flex justify-center md:justify-start">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/[0.04] border border-white/[0.08] px-4 py-2 backdrop-blur-sm">
              <Image
                src={siteConfig.brand.logoPath}
                alt={siteConfig.brand.name}
                width={32}
                height={32}
                priority
                className="w-8 h-8 object-contain opacity-90"
              />
              <p className="text-[0.65rem] md:text-[0.7rem] uppercase tracking-[0.3em] text-primary/75 font-medium">
                {t}
              </p>
            </div>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up opacity-0 delay-200 font-display text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-[-0.02em] text-white">
            {h}
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up opacity-0 delay-400 text-lg md:text-xl text-white/60 max-w-2xl mx-auto md:mx-0 leading-[1.75]">
            {s}
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up opacity-0 delay-500 flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-stretch sm:items-center">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto text-base font-semibold px-8 py-5 rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium group transition-all duration-300 hover:scale-[1.02]"
            >
              <Link href={cta1.href} className="flex items-center justify-center">
                {cta1.label}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base font-semibold px-8 py-5 rounded-xl border-white/[0.12] bg-white/[0.03] hover:bg-white/[0.07] text-white/90 backdrop-blur-sm hover:border-white/20 transition-all duration-300 hover:scale-[1.02]"
            >
              <Link href={cta2.href}>{cta2.label}</Link>
            </Button>
          </div>

          {/* Trust signals — single subtle text row */}
          {signals.length > 0 && (
            <div className="animate-fade-in-up opacity-0 delay-600 flex flex-wrap justify-center md:justify-start items-center gap-x-5 gap-y-2 pt-2">
              {signals.map((signal, i) => (
                <span key={signal} className="flex items-center gap-2 text-xs text-white/40 tracking-wide">
                  {i > 0 && <span className="w-px h-3 bg-white/15" aria-hidden="true" />}
                  <span className="w-1 h-1 rounded-full bg-primary/60 flex-shrink-0" />
                  {signal}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[5]" />
    </section>
  );
}
