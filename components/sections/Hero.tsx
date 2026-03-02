"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { motion } from "framer-motion";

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

  const t = tagline ?? config.tagline;
  const h = headline ?? config.headline;
  const s = subheadline ?? config.subheadline;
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

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-20 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column — copy */}
          <div className="space-y-7 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="inline-flex items-center gap-3 rounded-full bg-white/[0.04] border border-white/[0.08] px-4 py-2 backdrop-blur-sm">
                <Image
                  src={siteConfig.brand.logoPath}
                  alt={siteConfig.brand.name}
                  width={32}
                  height={32}
                  priority
                  className="w-7 h-7 object-contain opacity-90"
                />
                <p className="text-[0.65rem] md:text-[0.7rem] uppercase tracking-[0.3em] text-primary/75 font-medium">
                  {t}
                </p>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[3.5rem] xl:text-6xl font-extrabold leading-[1.08] tracking-[-0.02em] text-white"
            >
              {h}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-white/55 max-w-xl mx-auto lg:mx-0 leading-[1.75]"
            >
              {s}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-stretch sm:items-center"
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto text-base font-semibold px-8 py-5 rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium group transition-all duration-300 hover:scale-[1.02]"
              >
                <Link
                  href={cta1.href}
                  className="flex items-center justify-center"
                >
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
            </motion.div>

            {/* Trust signals */}
            {signals.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap justify-center lg:justify-start items-center gap-x-5 gap-y-2 pt-1"
              >
                {signals.map((signal) => (
                  <span
                    key={signal}
                    className="flex items-center gap-2 text-xs text-white/45 tracking-wide"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary/70 flex-shrink-0" />
                    {signal}
                  </span>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right column — hero visual (browser mockup) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Glow behind */}
              <div className="absolute -inset-4 bg-primary/[0.06] rounded-3xl blur-2xl" />

              {/* Browser frame */}
              <div className="relative rounded-2xl border border-white/[0.1] bg-white/[0.03] backdrop-blur-sm overflow-hidden shadow-2xl shadow-black/30">
                {/* Chrome bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.04] border-b border-white/[0.06]">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  </div>
                  <div className="flex-1 mx-4 h-6 rounded-md bg-white/[0.05] flex items-center px-3">
                    <span className="text-[0.6rem] text-white/20 truncate">
                      yourwebsite.com
                    </span>
                  </div>
                </div>

                {/* Mock page content */}
                <div className="p-6 space-y-5">
                  {/* Nav mock */}
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-20 rounded bg-primary/30" />
                    <div className="flex gap-3">
                      <div className="h-2.5 w-10 rounded bg-white/[0.06]" />
                      <div className="h-2.5 w-10 rounded bg-white/[0.06]" />
                      <div className="h-2.5 w-10 rounded bg-white/[0.06]" />
                    </div>
                  </div>

                  {/* Hero mock */}
                  <div className="space-y-3 py-4">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "80%" }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                      className="h-4 rounded bg-white/[0.1]"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "60%" }}
                      transition={{ duration: 0.8, delay: 0.9 }}
                      className="h-4 rounded bg-white/[0.07]"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "45%" }}
                      transition={{ duration: 0.8, delay: 1.0 }}
                      className="h-3 rounded bg-white/[0.04] mt-2"
                    />
                  </div>

                  {/* CTA mock */}
                  <div className="flex gap-3">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 1.2 }}
                      className="h-8 w-28 rounded-lg bg-primary/40"
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 1.3 }}
                      className="h-8 w-24 rounded-lg bg-white/[0.06] border border-white/[0.08]"
                    />
                  </div>

                  {/* Cards grid mock */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 1.4 + i * 0.1 }}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 space-y-2"
                      >
                        <div className="h-2.5 w-3/4 rounded bg-white/[0.08]" />
                        <div className="h-2 w-full rounded bg-white/[0.04]" />
                        <div className="h-2 w-2/3 rounded bg-white/[0.04]" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Metrics mock */}
                  <div className="flex justify-between pt-2">
                    {["+47%", "1.9s", "2x"].map((val, i) => (
                      <motion.div
                        key={val}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 1.7 + i * 0.1 }}
                        className="text-center"
                      >
                        <p className="text-sm font-bold text-primary/60">
                          {val}
                        </p>
                        <p className="text-[0.5rem] text-white/20 mt-0.5">
                          metric
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="absolute -bottom-3 -left-3 bg-background/90 backdrop-blur-md border border-white/[0.1] rounded-xl px-4 py-2.5 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs font-medium text-white/70">
                    Launch-ready
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[5]" />
    </section>
  );
}
