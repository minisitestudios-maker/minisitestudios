"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { ScrollReveal } from "@/components/ScrollReveal";
import { motion } from "framer-motion";

export function Pricing() {
  const tiers = siteConfig.pricing;

  return (
    <section
      id="pricing"
      className="py-24 md:py-32 relative"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center mb-16 md:mb-20">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-5 sm:mb-4 font-medium">
              Pricing
            </p>
            <h2
              id="pricing-heading"
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-5 mt-3 sm:mt-0"
            >
              Invest in{" "}
              <span className="text-gradient">Outcomes</span>, Not Pages
            </h2>
            <p className="text-base md:text-lg text-white/40 leading-relaxed max-w-lg mx-auto">
              Every engagement is built around your business goals — not a page
              count. Pick the level that fits your stage.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-5 items-start">
          {tiers.map((tier, i) => (
            <ScrollReveal key={tier.name} delay={i * 0.1}>
              <motion.div
                whileHover={{
                  y: -6,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className={`relative flex flex-col h-full rounded-2xl border p-7 md:p-8 transition-all duration-300 ${
                  tier.highlighted
                    ? "border-primary/40 bg-primary/[0.04] shadow-[0_0_60px_-12px_rgba(0,150,136,0.2),0_0_20px_-8px_rgba(0,150,136,0.1)] md:scale-[1.03] md:-my-2 md:z-10"
                    : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.035]"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground px-4 py-1.5 rounded-full shadow-lg shadow-primary/20">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white/90 mb-1.5">
                    {tier.name}
                  </h3>
                  <p className="text-sm text-white/35 leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                <div className="mb-7">
                  <span className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.06)]">
                    {tier.price}
                  </span>
                  <span className="text-sm text-white/30 ml-1.5">/project</span>
                  {tier.subtitle && (
                    <p className="text-xs text-primary/70 font-medium mt-2 tracking-wide">
                      {tier.subtitle}
                    </p>
                  )}
                </div>

                <div className="space-y-5 mb-8 flex-1">
                  {tier.featureGroups.map((group) => (
                    <div key={group.category}>
                      <p className="text-[0.65rem] uppercase tracking-[0.18em] text-white/25 font-semibold mb-2.5">
                        {group.category}
                      </p>
                      <ul className="space-y-2.5" role="list">
                        {group.items.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm text-white/55"
                          >
                            <Check
                              className={`h-4 w-4 flex-shrink-0 mt-0.5 ${
                                tier.highlighted
                                  ? "text-primary"
                                  : "text-primary/60"
                              }`}
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <Button
                  asChild
                  size="lg"
                  className={`w-full rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] ${
                    tier.highlighted
                      ? "bg-primary hover:bg-primary text-primary-foreground btn-cta-premium"
                      : "bg-white/[0.06] hover:bg-white/[0.1] text-white/80 border border-white/[0.1] hover:border-white/[0.15]"
                  }`}
                >
                  <Link
                    href={tier.ctaHref}
                    className="flex items-center justify-center"
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Not sure CTA */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 md:mt-20 text-center">
            <p className="text-base text-white/40 mb-5">
              Not sure which plan fits?
            </p>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-xl border-white/[0.1] bg-transparent hover:bg-white/[0.04] hover:border-white/[0.15] text-white/70 hover:text-white transition-all duration-300 px-8"
            >
              <Link href="/contact" className="flex items-center">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
