import { siteConfig } from "@/config/siteConfig";
import type { TestimonialConfig } from "@/config/siteConfig";
import { Star } from "lucide-react";

interface TestimonialsProps {
  testimonials?: TestimonialConfig[];
}

export function Testimonials({ testimonials }: TestimonialsProps = {}) {
  const items = testimonials ?? siteConfig.testimonials;

  return (
    <section className="py-24 md:py-28 relative overflow-hidden" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
            Client Results
          </p>
          <h2 id="testimonials-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            What Clients <span className="text-gradient">Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((t, index) => (
            <div
              key={index}
              className="p-6 md:p-8 rounded-xl border border-white/[0.07] bg-white/[0.025] card-hover group"
            >
              {t.rating && (
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < t.rating!
                          ? "text-primary fill-primary"
                          : "text-white/15"
                      }`}
                    />
                  ))}
                </div>
              )}
              <p className="text-white/70 leading-[1.7] mb-6 text-sm md:text-base">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-white/[0.06] pt-5">
                <p className="font-semibold text-sm text-white/85">{t.name}</p>
                <p className="text-xs text-white/35 mt-0.5">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
