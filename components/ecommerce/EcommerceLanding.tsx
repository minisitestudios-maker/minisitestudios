"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  TrendingUp,
  Search,
  ShoppingCart,
  Gauge,
  BarChart3,
  AlertTriangle,

} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CompaniesCarousel } from "@/components/sections/CompaniesCarousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AuditForm } from "@/components/ecommerce/AuditForm";
import { StickyAuditCTA } from "@/components/ecommerce/StickyAuditCTA";
import { EcommerceHeroScroll } from "@/components/ecommerce/ecommerce-hero-scroll";

const painPoints = [
  {
    icon: Gauge,
    title: "Slow Load Times",
    description:
      "Every second of delay costs you 7% in conversions. Most e-commerce stores load in 5+ seconds on mobile — bleeding revenue with every page view.",
  },
  {
    icon: AlertTriangle,
    title: "Low Conversion Rates",
    description:
      "Poor checkout flows, weak CTAs, and confusing layouts turn browsers into bouncers. The average store converts under 2% — you can do better.",
  },
  {
    icon: Search,
    title: "Invisible to Search Engines",
    description:
      "Without proper technical SEO, product schema, and page structure, your products don't show up where customers are searching.",
  },
];

const solutions = [
  {
    icon: Zap,
    title: "Lightning-Fast Performance",
    description:
      "Sub-2-second load times with optimized images, code splitting, and edge deployment. Speed that keeps customers engaged.",
  },
  {
    icon: ShoppingCart,
    title: "Conversion-Engineered Checkout",
    description:
      "Streamlined purchase flows, trust signals at every step, and mobile-first cart experiences that reduce abandonment.",
  },
  {
    icon: Search,
    title: "Product SEO That Ranks",
    description:
      "Technical SEO, product schema markup, and content architecture so your products appear when customers search.",
  },
  {
    icon: BarChart3,
    title: "Full Tracking & Attribution",
    description:
      "GA4, conversion events, and revenue attribution configured from day one. Know exactly what's driving sales.",
  },
];

const benefits = [
  {
    icon: Gauge,
    title: "Store Performance Optimisation",
    description:
      "Core Web Vitals tuned, images optimised, lazy loading configured. Your store loads fast on every device.",
  },
  {
    icon: TrendingUp,
    title: "Conversion Rate & Checkout Engineering",
    description:
      "Data-driven layouts, A/B-ready pages, and friction-free checkout that turns visitors into paying customers.",
  },
  {
    icon: Search,
    title: "Technical SEO for Product Discoverability",
    description:
      "Product schema, canonical URLs, crawl optimisation, and structured data so search engines love your catalog.",
  },
  {
    icon: BarChart3,
    title: "Tracking & Analytics Setup",
    description:
      "GA4, enhanced e-commerce events, conversion tracking, and UTM attribution — all configured and tested.",
  },
];

const ecommerceFaq = [
  {
    question: "What does the free store audit include?",
    answer:
      "We review your store's load speed, conversion bottlenecks, SEO gaps, checkout flow, and mobile experience. You'll get a personalised report with actionable recommendations — whether you work with us or not.",
  },
  {
    question: "How long does a typical e-commerce build take?",
    answer:
      "Most builds launch within 5–15 business days depending on catalogue size and complexity. We'll give you a clear timeline before we start.",
  },
  {
    question: "Do you work with Shopify, WooCommerce, or custom?",
    answer:
      "All of the above. We build on Shopify, headless Shopify (Hydrogen), WooCommerce, and fully custom Next.js stores. We'll recommend the best platform for your needs.",
  },
  {
    question: "What about ongoing support after launch?",
    answer:
      "Every build includes 30 days post-launch support. We also offer ongoing maintenance and optimisation packages for stores that want continuous improvement.",
  },
  {
    question: "Will I own the code and design?",
    answer:
      "100%. Once delivered and paid, all code, design assets, and content belong to you. No lock-in, no recurring platform fees from us.",
  },
  {
    question: "How is this different from a Shopify theme?",
    answer:
      "Themes are one-size-fits-all. We build custom — optimised for your products, your customers, and your conversion goals. No bloated code, no unnecessary plugins slowing things down.",
  },
];

const metrics = [
  { value: "+47%", label: "Avg. Conversion Increase" },
  { value: "<2s", label: "Load Time Target" },
  { value: "+120%", label: "Organic Traffic Growth" },
  { value: "3–5", label: "Day Delivery" },
];

export function EcommerceLanding() {
  const { brand } = siteConfig;
  const funnel = siteConfig.funnel;

  const scrollToForm = () => {
    const el = document.getElementById("audit-form-hero");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ─── Minimal Nav (no main site nav for ad traffic) ─── */}
      <nav aria-label="E-commerce landing navigation" className="fixed top-0 z-50 w-full bg-background/95 backdrop-blur-xl border-b border-white/[0.06] py-3">
        <div className="mx-auto max-w-6xl px-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={brand.logoPath}
              alt={brand.name}
              width={48}
              height={48}
              priority
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
            />
            <span className="font-bold text-lg hidden sm:block">
              <span className="text-primary">{brand.name.split(" ")[0]}</span>
              <span className="text-foreground/80">
                {" "}
                {brand.name.split(" ").slice(1).join(" ")}
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex rounded-xl border-white/[0.1] bg-transparent hover:bg-white/[0.04] text-white/70 text-sm"
            >
              <Link href="/contact">Book Strategy Call</Link>
            </Button>
            <Button
              onClick={scrollToForm}
              size="sm"
              className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm btn-cta-premium"
            >
              Request Free Audit
            </Button>
          </div>
        </div>
      </nav>

      {/* ─── Scroll Animation Hero ─── */}
      <EcommerceHeroScroll />

      {/* ─── Hero Section ─── */}
      <section className="relative pt-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 hero-vignette" />
        <div className="absolute inset-0 hero-noise" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left — copy */}
            <div className="space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5"
              >
                <ShoppingCart className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium text-primary/90 uppercase tracking-wider">
                  E-Commerce Specialists
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-5xl font-extrabold leading-[1.1] tracking-[-0.02em] text-white"
              >
                Custom E-Commerce Stores Built to{" "}
                <span className="text-gradient">Convert</span> — Not Just
                Look Good
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-white/50 max-w-lg leading-relaxed"
              >
                Fast, SEO-ready, revenue-focused builds that maximise your
                sales. We engineer every page to turn visitors into customers.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Button
                  onClick={scrollToForm}
                  size="lg"
                  className="text-base font-semibold px-8 py-5 rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium group transition-all duration-300 hover:scale-[1.02]"
                >
                  Request Free Store Audit
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-base font-semibold px-8 py-5 rounded-xl border-white/[0.12] bg-white/[0.03] hover:bg-white/[0.07] text-white/90 backdrop-blur-sm hover:border-white/20 transition-all duration-300"
                >
                  <Link href="/contact">Book Strategy Call</Link>
                </Button>
              </motion.div>

              {/* Trust metrics row */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2"
              >
                {metrics.map((metric) => (
                  <div key={metric.label} className="text-center sm:text-left">
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-primary tracking-tight">
                      {metric.value}
                    </p>
                    <p className="text-[0.65rem] text-white/35 uppercase tracking-wider font-medium mt-0.5">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right — form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <AuditForm id="audit-form-hero" />
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-[5]" />
      </section>

      {/* ─── Trust Logos ─── */}
      <CompaniesCarousel
        companies={
          "companies" in funnel ? [...funnel.companies] : []
        }
      />

      {/* ─── Problem Section ─── */}
      <section className="py-20 md:py-28 relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs uppercase tracking-[0.25em] text-red-400/70 mb-4 font-medium">
                The Problem
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-5 text-white">
                Is Your Store{" "}
                <span className="text-red-400/80">Leaving Money</span> on the
                Table?
              </h2>
              <p className="text-base md:text-lg text-white/40 leading-relaxed">
                Most e-commerce stores lose thousands in revenue every month to
                these common issues.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {painPoints.map((point, i) => (
              <ScrollReveal key={point.title} delay={i * 0.1}>
                <div className="group p-6 md:p-7 rounded-xl border border-red-400/10 bg-red-400/[0.02] hover:border-red-400/20 hover:bg-red-400/[0.04] transition-all duration-300 h-full">
                  <div className="w-11 h-11 rounded-lg bg-red-400/10 flex items-center justify-center mb-5">
                    <point.icon className="h-5 w-5 text-red-400/70" />
                  </div>
                  <h3 className="text-base font-semibold mb-2 text-white/90">
                    {point.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Solution Section ─── */}
      <section className="py-20 md:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
                The Solution
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-5 text-white">
                We Build E-Commerce Stores That{" "}
                <span className="text-gradient">Perform</span>
              </h2>
              <p className="text-base md:text-lg text-white/40 leading-relaxed">
                Every store we build is engineered for speed, search visibility,
                and conversion — from the first product page to the final
                checkout.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {solutions.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <div className="group flex gap-5 p-6 md:p-7 rounded-xl border border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.05] hover:border-white/[0.14] card-hover transition-all duration-300 h-full">
                  <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors duration-300">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-2 text-white/90 group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/40 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Mid-section CTA */}
          <ScrollReveal delay={0.3}>
            <div className="text-center mt-12">
              <Button
                onClick={scrollToForm}
                size="lg"
                className="text-base font-semibold px-8 py-5 rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium group transition-all duration-300 hover:scale-[1.02]"
              >
                Request Free Store Audit
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Benefits Grid ─── */}
      <section className="py-20 md:py-28 relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
                What You Get
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-white">
                Built for{" "}
                <span className="text-gradient">E-Commerce Performance</span>
              </h2>
              <p className="text-base md:text-lg text-white/40 leading-relaxed">
                Every build includes the foundations that drive revenue — not
                just a pretty storefront.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {benefits.map((benefit, i) => (
              <ScrollReveal key={benefit.title} delay={i * 0.08}>
                <div className="group p-6 md:p-8 rounded-xl border border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.05] hover:border-white/[0.14] card-hover transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-white/90 group-hover:text-white transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Value Framing ─── */}
      <section className="py-16 md:py-20 relative">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-2xl border border-primary/15 bg-primary/[0.03] p-8 md:p-12 text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-5 font-medium">
                Investment
              </p>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-4 text-white">
                Start With a Free Audit — Zero Risk
              </h2>
              <p className="text-base md:text-lg text-white/45 leading-relaxed max-w-2xl mx-auto mb-8">
                Every engagement starts with a complimentary store audit. We
                identify performance gaps, conversion blockers, and SEO
                opportunities specific to your store — before you spend a
                dollar.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-8">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-white/60">
                    Free audit — customised insights
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-white/60">
                    Paid builds from $2,500
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-white/60">
                    No lock-in contracts
                  </span>
                </div>
              </div>
              <Button
                onClick={scrollToForm}
                size="lg"
                className="text-base font-semibold px-10 py-5 rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium group transition-all duration-300 hover:scale-[1.02]"
              >
                Request Your Free Audit
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Social Proof ─── */}
      <section className="py-20 md:py-28 relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
                Results
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-white">
                What Our Clients{" "}
                <span className="text-gradient">Say</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {siteConfig.testimonials
              .slice(0, 4)
              .map((t, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div className="p-6 md:p-7 rounded-xl border border-white/[0.07] bg-white/[0.025] card-hover h-full">
                    {t.rating && (
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <svg
                            key={j}
                            className={`h-3.5 w-3.5 ${
                              j < t.rating!
                                ? "text-primary fill-primary"
                                : "text-white/15"
                            }`}
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    )}
                    <p className="text-white/65 leading-[1.7] mb-5 text-sm md:text-base">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="border-t border-white/[0.06] pt-4">
                      <p className="font-semibold text-sm text-white/85">
                        {t.name}
                      </p>
                      <p className="text-xs text-white/35 mt-0.5">{t.role}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section
        className="py-20 md:py-28 relative"
        aria-labelledby="ecom-faq-heading"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
                FAQ
              </p>
              <h2
                id="ecom-faq-heading"
                className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white"
              >
                Common <span className="text-gradient">Questions</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Accordion type="single" collapsible className="space-y-3">
              {ecommerceFaq.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-6 data-[state=open]:border-white/[0.12] data-[state=open]:bg-white/[0.04] transition-colors duration-200"
                >
                  <AccordionTrigger className="text-left text-base font-semibold text-white/85 hover:text-white hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-white/50 leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.04] to-transparent" />
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
              Ready to Grow?
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-5 text-white">
              Stop Losing Sales to a{" "}
              <span className="text-gradient">Slow, Underperforming</span> Store
            </h2>
            <p className="text-base md:text-lg text-white/45 leading-relaxed mb-8 max-w-xl mx-auto">
              Get your free, custom store audit and see exactly where
              you&apos;re losing revenue — and how to fix it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={scrollToForm}
                size="lg"
                className="text-base font-semibold px-10 py-5 rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium group transition-all duration-300 hover:scale-[1.02]"
              >
                Request Free Store Audit
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base font-semibold px-8 py-5 rounded-xl border-white/[0.12] bg-white/[0.03] hover:bg-white/[0.07] text-white/90 backdrop-blur-sm hover:border-white/20 transition-all duration-300"
              >
                <Link href="/contact">Book a Strategy Call</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Minimal Footer ─── */}
      <div className="mt-auto py-8 pb-20 sm:pb-8 border-t border-white/[0.04]">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/30">
          <span>
            {siteConfig.footer.copyright}
          </span>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="hover:text-primary transition-colors"
            >
              Back to {brand.name}
            </Link>
            <Link
              href="/privacy"
              className="hover:text-primary transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-primary transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>

      {/* ─── Sticky CTA Bar ─── */}
      <StickyAuditCTA />
    </div>
  );
}
