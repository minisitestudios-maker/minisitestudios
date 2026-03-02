"use client";

import { siteConfig, iconMap } from "@/config/siteConfig";
import { ScrollReveal } from "@/components/ScrollReveal";

export function BenefitsGrid() {
  const benefits = siteConfig.benefits;

  return (
    <section
      id="benefits"
      className="py-24 md:py-28 relative"
      aria-labelledby="benefits-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
              Why Work With Us
            </p>
            <h2
              id="benefits-heading"
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
            >
              Everything You Need to{" "}
              <span className="text-gradient">Launch & Grow</span>
            </h2>
            <p className="text-base md:text-lg text-white/50 leading-relaxed">
              From concept to conversion — we handle every detail so you can
              focus on your business.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((benefit, i) => {
            const Icon = iconMap[benefit.icon];
            return (
              <ScrollReveal key={benefit.title} delay={i * 0.08}>
                <div className="group p-6 rounded-xl border border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.05] hover:border-white/[0.14] card-hover transition-all duration-300 h-full">
                  {Icon && (
                    <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                  )}
                  <h3 className="text-base font-semibold mb-2 text-white/90 group-hover:text-white transition-colors duration-200">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-white/45 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
