import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import type { CaseStudyConfig } from "@/config/siteConfig";

interface CaseStudiesProps {
  caseStudies?: CaseStudyConfig[];
  showCta?: boolean;
}

export function CaseStudies({
  caseStudies,
  showCta = true,
}: CaseStudiesProps = {}) {
  const items = caseStudies ?? siteConfig.caseStudies;

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">
            Our Work
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
            Case <span className="italic text-gradient">Studies</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((study) => (
            <Card
              key={study.title}
              className="glass border-border/30 card-hover overflow-hidden group"
            >
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-2">{study.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed mb-4">
                  {study.description}
                </p>
                {study.tags && study.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {study.href && (
                  <Link
                    href={study.href}
                    className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1"
                  >
                    View project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {showCta && (
          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-foreground/20 hover:bg-foreground/5"
            >
              <Link href="/contact" className="flex items-center">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
