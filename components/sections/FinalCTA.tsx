"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export function FinalCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name") as string,
      email: data.get("email") as string,
      website: data.get("website") as string,
      adSpend: data.get("adSpend") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          message: `Website: ${payload.website || "N/A"} | Monthly Ad Spend: ${payload.adSpend || "N/A"}`,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch {
      // Silently handle — form stays visible for retry
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.04] to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — copy + CTA */}
          <ScrollReveal>
            <div className="text-center lg:text-left">
              <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
                Let&apos;s Build Something
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-white">
                Ready to Turn Your Website Into a{" "}
                <span className="text-gradient">Revenue Machine</span>?
              </h2>
              <p className="text-base md:text-lg text-white/50 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Book a free strategy call — no pressure, no pitch deck. Just a
                straight conversation about your goals and how we can hit them.
              </p>
              <Button
                asChild
                size="lg"
                className="text-base px-10 py-5 rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium group transition-all duration-300 hover:scale-[1.02]"
              >
                <Link href="/contact" className="flex items-center">
                  Book a Free Strategy Call
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>

          {/* Right — lead form */}
          <ScrollReveal delay={0.15}>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-sm p-7 md:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-5">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2 text-white">
                    Thank You!
                  </h3>
                  <p className="text-sm text-white/50">
                    We&apos;ll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-lg font-semibold mb-1 text-white/90">
                    Get in touch
                  </h3>
                  <p className="text-sm text-white/40 mb-6">
                    Fill this out and we&apos;ll reach out within 24 hours.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="final-name"
                        className="text-sm text-white/60"
                      >
                        Name *
                      </Label>
                      <Input
                        id="final-name"
                        name="name"
                        required
                        placeholder="Your name"
                        className="bg-white/[0.04] border-white/[0.08] focus:border-primary placeholder:text-white/20"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="final-email"
                        className="text-sm text-white/60"
                      >
                        Email *
                      </Label>
                      <Input
                        id="final-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className="bg-white/[0.04] border-white/[0.08] focus:border-primary placeholder:text-white/20"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="final-website"
                        className="text-sm text-white/60"
                      >
                        Current Website
                      </Label>
                      <Input
                        id="final-website"
                        name="website"
                        type="url"
                        placeholder="https://yoursite.com"
                        className="bg-white/[0.04] border-white/[0.08] focus:border-primary placeholder:text-white/20"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="final-adspend"
                        className="text-sm text-white/60"
                      >
                        Monthly Ad Spend
                      </Label>
                      <select
                        id="final-adspend"
                        name="adSpend"
                        className="w-full h-10 rounded-md border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-white/70 focus:border-primary focus:outline-none"
                      >
                        <option value="">Select range</option>
                        <option value="0-1k">Under $1,000</option>
                        <option value="1k-5k">$1,000 – $5,000</option>
                        <option value="5k-20k">$5,000 – $20,000</option>
                        <option value="20k+">$20,000+</option>
                        <option value="none">Not running ads</option>
                      </select>
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all duration-200 hover:scale-[1.01]"
                    >
                      {submitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
