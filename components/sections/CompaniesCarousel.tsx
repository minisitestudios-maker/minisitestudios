"use client";

import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";

interface Company {
  name: string;
  logo?: string;
}

interface CompaniesCarouselProps {
  companies?: Company[];
  title?: string;
}

export function CompaniesCarousel({
  companies,
  title = "Companies we've worked with",
}: CompaniesCarouselProps = {}) {
  const items =
    companies ??
    ("clientLogos" in siteConfig ? [...siteConfig.clientLogos] : []);

  if (items.length === 0) return null;

  const doubled = [...items, ...items];

  return (
    <section
      className="py-14 overflow-hidden"
      aria-label="Companies we've worked with"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-xs uppercase tracking-[0.25em] text-white/30 font-medium">
          {title}
        </p>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <div className="flex animate-marquee gap-12 md:gap-16">
          {doubled.map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="flex-shrink-0 flex items-center justify-center px-6"
            >
              {company.logo ? (
                <div className="relative w-28 h-10 sm:w-32 sm:h-12 md:w-40 md:h-14 flex items-center justify-center">
                  <Image
                    src={company.logo}
                    alt={company.name}
                    width={160}
                    height={56}
                    className="object-contain max-h-14 w-auto grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  />
                </div>
              ) : (
                <span className="text-lg md:text-xl font-semibold text-foreground/60 whitespace-nowrap">
                  {company.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
