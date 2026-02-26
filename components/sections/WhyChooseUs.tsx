import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface WhyItem {
  title: string;
  description: string;
}

interface WhyChooseUsProps {
  items?: WhyItem[];
}

export function WhyChooseUs({ items }: WhyChooseUsProps = {}) {
  const whyItems = items ?? ("whyChooseUs" in siteConfig ? siteConfig.whyChooseUs : []);

  if (whyItems.length === 0) return null;

  return (
    <section
      className="py-24 md:py-28 relative overflow-hidden"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
            Why Us
          </p>
          <h2
            id="why-choose-heading"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            Built Different.<br />
            <span className="text-gradient">By Design.</span>
          </h2>
          <p className="text-base md:text-lg text-white/50 leading-relaxed">
            No account managers. No templates. No guesswork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {whyItems.map((item, i) => (
            <div
              key={item.title}
              className="p-6 rounded-xl border border-white/[0.07] bg-white/[0.025] card-hover"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[0.65rem] font-mono text-primary/50 tracking-wider">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold text-base text-white/90">{item.title}</h3>
              </div>
              <p className="text-sm text-white/45 leading-relaxed pl-[calc(1rem+12px)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Button
            asChild
            size="lg"
            className="rounded-xl bg-primary hover:bg-primary text-primary-foreground btn-cta-premium transition-all duration-300 hover:scale-[1.02]"
          >
            <Link href="/contact" className="flex items-center">
              Request Proposal
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
