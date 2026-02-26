import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface CTABannerProps {
  headline?: string;
  subheadline?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CTABanner({
  headline,
  subheadline,
  buttonLabel,
  buttonHref,
}: CTABannerProps = {}) {
  const config = siteConfig.ctaBanner;
  const h = headline ?? config.headline;
  const s = subheadline ?? config.subheadline;
  const label = buttonLabel ?? config.buttonLabel;
  const href = buttonHref ?? config.buttonHref;

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.04] to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-6 font-medium">
            Get Started
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-white">
            {h}
          </h2>
          <p className="text-base md:text-lg text-white/50 mb-10 max-w-xl mx-auto leading-relaxed">
            {s}
          </p>
          <Button
            asChild
            size="lg"
            className="text-base px-10 py-5 rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium group transition-all duration-300 hover:scale-[1.02]"
          >
            <Link href={href} className="flex items-center">
              {label}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
