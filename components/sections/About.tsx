import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface AboutProps {
  story?: string;
  whyUs?: string[];
}

export function About({ story, whyUs }: AboutProps = {}) {
  const config = siteConfig.about;
  const s = story ?? config.story;
  const points = whyUs ?? config.whyUs;

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
            About Us
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-8">
            Our <span className="italic text-gradient">Story</span>
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed mb-12">
            {s}
          </p>

          <h3 className="text-xl font-semibold mb-6">Why work with us?</h3>
          <div className="space-y-4 mb-12">
            {points.map((point, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                </div>
                <p className="text-foreground/80">{point}</p>
              </div>
            ))}
          </div>

          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary hover:bg-primary/90"
          >
            <Link href="/contact" className="flex items-center">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
