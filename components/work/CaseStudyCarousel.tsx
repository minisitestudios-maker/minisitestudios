"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CaseStudyCard } from "./CaseStudyCard";
import type { CaseStudy } from "@/lib/caseStudies";

interface CaseStudyCarouselProps {
  studies: CaseStudy[];
}

export function CaseStudyCarousel({ studies }: CaseStudyCarouselProps) {
  const autoplay = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
      dragFree: false,
    },
    [autoplay.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    if (mq.matches) {
      autoplay.current.stop();
    }
    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) autoplay.current.stop();
      else autoplay.current.play();
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
    if (!prefersReducedMotion) autoplay.current.reset();
  }, [emblaApi, prefersReducedMotion]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
    if (!prefersReducedMotion) autoplay.current.reset();
  }, [emblaApi, prefersReducedMotion]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
      if (!prefersReducedMotion) autoplay.current.reset();
    },
    [emblaApi, prefersReducedMotion]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );

  return (
    <div
      className="relative"
      aria-roledescription="carousel"
      aria-label="Case studies"
    >
      {/* Viewport */}
      <div
        ref={emblaRef}
        className="overflow-hidden"
        onKeyDown={handleKeyDown}
      >
        <div className="flex gap-5 md:gap-6">
          {studies.map((study, i) => (
            <div
              key={study.slug}
              className="flex-shrink-0 w-[88vw] sm:w-[75vw] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-14px)] min-w-0"
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${i + 1} of ${studies.length}: ${study.title}`}
            >
              <CaseStudyCard study={study} />
            </div>
          ))}
        </div>
      </div>

      {/* Controls row */}
      <div className="flex items-center justify-between mt-8">
        {/* Dot indicators */}
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Carousel navigation"
        >
          {studies.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === selectedIndex}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                i === selectedIndex
                  ? "w-6 bg-primary"
                  : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Arrow controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={scrollPrev}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-xl border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/[0.18] flex items-center justify-center text-white/50 hover:text-white/90 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next slide"
            className="w-9 h-9 rounded-xl border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/[0.18] flex items-center justify-center text-white/50 hover:text-white/90 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
