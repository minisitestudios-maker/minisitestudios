"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle2 } from "lucide-react";

interface AuditFormProps {
  id?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  compact?: boolean;
}

export function AuditForm({
  id = "audit-form",
  title = "Get Your Free Store Audit",
  description = "Tell us about your store and we'll send a custom audit — no obligation.",
  ctaLabel = "Request Free Audit",
  compact = false,
}: AuditFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const utmRef = useRef<Record<string, string>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    utmRef.current = {
      utm_source: params.get("utm_source") ?? "",
      utm_campaign: params.get("utm_campaign") ?? "",
      utm_content: params.get("utm_content") ?? "",
      campaign: params.get("campaign") ?? "",
      ad_set: params.get("ad_set") ?? params.get("adset") ?? "",
      ad_name: params.get("ad_name") ?? params.get("adname") ?? "",
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/funnel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name") as string,
          email: data.get("email") as string,
          storeUrl: data.get("storeUrl") as string,
          monthlyRevenue: data.get("monthlyRevenue") as string,
          message: data.get("goal") as string,
          ...utmRef.current,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch {
      alert("There was an error submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        id={id}
        className="rounded-2xl border border-primary/20 bg-primary/[0.04] backdrop-blur-sm p-8 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-5 mx-auto">
          <CheckCircle2 className="h-8 w-8 text-primary" />
        </div>
        <h3 className="font-display text-xl font-semibold mb-2 text-white">
          Thank You!
        </h3>
        <p className="text-sm text-white/50">
          We&apos;ll review your store and get back within 24 hours with your
          custom audit.
        </p>
      </div>
    );
  }

  return (
    <div
      id={id}
      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-sm p-6 md:p-8"
    >
      <h3 className="font-display text-lg font-semibold mb-1 text-white/90">
        {title}
      </h3>
      <p className="text-sm text-white/40 mb-6">{description}</p>
      <form onSubmit={handleSubmit} className={compact ? "space-y-3" : "space-y-4"}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-name`} className="text-sm text-white/60">
              Name *
            </Label>
            <Input
              id={`${id}-name`}
              name="name"
              required
              placeholder="Your name"
              className="bg-white/[0.04] border-white/[0.08] focus:border-primary placeholder:text-white/20"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-email`} className="text-sm text-white/60">
              Email *
            </Label>
            <Input
              id={`${id}-email`}
              name="email"
              type="email"
              required
              placeholder="you@store.com"
              className="bg-white/[0.04] border-white/[0.08] focus:border-primary placeholder:text-white/20"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-storeUrl`} className="text-sm text-white/60">
            Store URL *
          </Label>
          <Input
            id={`${id}-storeUrl`}
            name="storeUrl"
            type="url"
            required
            placeholder="https://yourstore.com"
            className="bg-white/[0.04] border-white/[0.08] focus:border-primary placeholder:text-white/20"
          />
        </div>
        <div className="space-y-1.5">
          <Label
            htmlFor={`${id}-monthlyRevenue`}
            className="text-sm text-white/60"
          >
            Monthly Revenue
          </Label>
          <select
            id={`${id}-monthlyRevenue`}
            name="monthlyRevenue"
            className="w-full h-10 rounded-md border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-white/70 focus:border-primary focus:outline-none"
          >
            <option value="">Select range</option>
            <option value="0-10k">Under $10k</option>
            <option value="10k-50k">$10k – $50k</option>
            <option value="50k-100k">$50k – $100k</option>
            <option value="100k+">$100k+</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-goal`} className="text-sm text-white/60">
            What&apos;s your main goal?
          </Label>
          <Input
            id={`${id}-goal`}
            name="goal"
            placeholder="e.g. Increase conversion rate, improve speed..."
            className="bg-white/[0.04] border-white/[0.08] focus:border-primary placeholder:text-white/20"
          />
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all duration-200 hover:scale-[1.01] btn-cta-premium"
        >
          {submitting ? (
            "Sending..."
          ) : (
            <>
              {ctaLabel}
              <Send className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
        <p className="text-center text-[0.7rem] text-white/25">
          Free — no credit card required
        </p>
      </form>
    </div>
  );
}
