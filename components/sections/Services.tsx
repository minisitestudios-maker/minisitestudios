import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { siteConfig, iconMap } from "@/config/siteConfig";
import type { ServiceConfig } from "@/config/siteConfig";

interface ServicesProps {
  services?: ServiceConfig[];
  showCta?: boolean;
}

export function Services({ services, showCta = true }: ServicesProps = {}) {
  const items = services ?? siteConfig.services;

  return (
    <section className="py-24 md:py-28 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
            Services
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            What We <span className="text-gradient">Build</span>
          </h2>
          <p className="text-base md:text-lg text-white/50 leading-relaxed">
            Every engagement is scoped to drive measurable outcomes — not just deliverables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((service) => {
            const Icon = iconMap[service.icon];
            const serviceHref = service.id ? `/services#${service.id}` : "/services";
            return (
              <Link
                key={service.title}
                href={serviceHref}
                className="group p-6 rounded-xl border border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.05] hover:border-white/[0.12] card-hover block transition-colors duration-300"
              >
                {Icon && (
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                )}
                <h3 className="text-base font-semibold mb-2 text-white/90 group-hover:text-white transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">
                  {service.description}
                </p>
                {service.features && service.features.length > 0 && (
                  <ul className="mt-4 space-y-1.5">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="text-xs text-white/35 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-primary/50 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            );
          })}
        </div>

        {showCta && (
          <div className="mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-xl border-white/[0.1] bg-transparent hover:bg-white/[0.04] hover:border-white/[0.15] text-white/70 hover:text-white transition-all duration-300"
            >
              <Link href="/services" className="flex items-center">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
