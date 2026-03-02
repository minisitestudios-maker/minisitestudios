"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/config/siteConfig";
import { ScrollReveal } from "@/components/ScrollReveal";

export function FAQ() {
  const faqs = siteConfig.faq;

  return (
    <section
      id="faq"
      className="py-24 md:py-28 relative"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/70 mb-4 font-medium">
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
            >
              Frequently Asked{" "}
              <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-base md:text-lg text-white/50 leading-relaxed">
              Straight answers to the things you actually want to know.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Accordion
            type="single"
            collapsible
            className="space-y-3"
          >
            {faqs.map((faq, i) => (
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
  );
}
