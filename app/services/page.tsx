import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig, iconMap } from "@/config/siteConfig";
import { Process } from "@/components/sections/Process";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export const metadata = {
  title: `Web Development & SEO Services | ${siteConfig.brand.name}`,
  description:
    "Custom websites, technical SEO, landing pages, e-commerce, and ongoing support. Results-driven web development agency in Melbourne. Request a proposal.",
};

export default function ServicesPage() {
  const services = siteConfig.services;
  const faq = "faq" in siteConfig ? siteConfig.faq : [];

  return (
    <main className="flex flex-col">
      {/* Hero - Pain-driven intro */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-28">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse-glow delay-500" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
              Our Services
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-6">
              Web Development
              <span className="block italic text-primary/95">& SEO</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-4">
              Slow sites. Poor rankings. Low conversions. We fix that. Custom-coded
              websites and technical SEO built for businesses that measure
              success in leads and revenue.
            </p>
            <p className="text-base text-foreground/50 max-w-2xl mx-auto">
              No templates. No page builders. No fluff.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* What We Do - Service breakdown */}
      <section className="section-padding" aria-labelledby="services-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2
              id="services-heading"
              className="font-display text-3xl md:text-4xl lg:text-5xl mb-6"
            >
              What We <span className="italic text-gradient">Do</span>
            </h2>
          </div>

          <div className="space-y-12 max-w-5xl mx-auto">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card
                  key={service.title}
                  id={service.id}
                  className="glass border-border/30 overflow-hidden card-hover scroll-mt-24"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    <div className="p-8 lg:p-12 bg-primary/5 flex flex-col justify-center">
                      {Icon && (
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                      )}
                      <h3 className="font-display text-2xl lg:text-3xl mb-4">
                        {service.title}
                      </h3>
                      <p className="text-foreground/60 text-lg leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="p-8 lg:p-12">
                      {service.features && service.features.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-4 text-primary uppercase tracking-wider text-sm">
                            What&apos;s Included
                          </h4>
                          <ul className="space-y-3">
                            {service.features.map((f, i) => (
                              <li
                                key={i}
                                className="flex items-start space-x-3"
                              >
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-foreground/70">{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits section */}
      <section className="section-padding relative overflow-hidden water-ripple">
        <div className="absolute inset-0 hero-gradient opacity-30" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
              Benefits That <span className="italic text-gradient">Matter</span>
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Every project is built with outcomes in mind — speed, rankings,
              and conversions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              "Faster load times = higher rankings and better UX",
              "Technical SEO foundations that compound over time",
              "Conversion-focused design, not aesthetics alone",
              "Clean code you can maintain and scale",
              "Transparent reporting and attribution",
              "Direct access to the team building your site",
            ].map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-4 p-6 rounded-2xl glass border-border/30"
              >
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-foreground/80">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process section */}
      <Process />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* FAQ section */}
      {faq.length > 0 && (
        <section className="section-padding" aria-labelledby="faq-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center mb-16">
              <h2
                id="faq-heading"
                className="font-display text-3xl md:text-4xl lg:text-5xl mb-6"
              >
                Frequently Asked <span className="italic text-gradient">Questions</span>
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {faq.map((item: { question: string; answer: string }, index: number) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl glass border-border/30"
                >
                  <h3 className="font-semibold text-lg mb-3">{item.question}</h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Strong CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10" />
        <div className="absolute inset-0 hero-gradient opacity-50" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6">
              Ready to Turn Your Website Into a{" "}
              <span className="italic text-gradient">Revenue Machine?</span>
            </h2>
            <p className="text-lg text-foreground/60 mb-10">
              Request a proposal or book a free strategy call. No pressure —
              just a straight conversation about your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary hover:bg-primary/90 btn-cta-premium px-10 py-7 text-lg"
              >
                <Link href="/contact" className="flex items-center">
                  Request Proposal
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-foreground/25 hover:bg-foreground/5 px-10 py-7 text-lg"
              >
                <Link href="/contact" className="flex items-center">
                  Free Strategy Call
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
