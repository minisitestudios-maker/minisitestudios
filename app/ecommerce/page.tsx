import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FunnelForm } from "@/components/sections/FunnelForm";
import { CompaniesCarousel } from "@/components/sections/CompaniesCarousel";
import { siteConfig } from "@/config/siteConfig";

export const metadata = {
  title: `E-commerce Websites | ${siteConfig.brand.name}`,
  description:
    "Turn your store into a conversion machine. Custom e-commerce sites with SEO, fast checkout, and conversion optimization. Get a free store audit.",
};

export default function EcommercePage() {
  const { brand, funnel } = siteConfig;
  const videoPath = "videoPath" in funnel ? funnel.videoPath : "";
  const videoPoster = "videoPoster" in funnel && funnel.videoPoster ? funnel.videoPoster : undefined;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Minimal Nav - Logo + CTA only */}
      <nav className="fixed top-0 z-50 w-full bg-background/95 backdrop-blur-lg border-b border-border/50 py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src={brand.logoPath}
              alt={brand.name}
              width={48}
              height={48}
            />
            <span className="font-bold text-lg">
              <span className="text-primary">{brand.name.split(" ")[0]}</span>
              <span className="text-foreground/80">
                {" "}
                {brand.name.split(" ").slice(1).join(" ")}
              </span>
            </span>
          </Link>
          <Button asChild size="sm" className="rounded-full bg-primary hover:bg-primary/90">
            <Link href="/contact">{funnel.hero.ctaLabel}</Link>
          </Button>
        </div>
      </nav>

      {/* Video Hero */}
      <section className="relative pt-16 min-h-[50vh] flex items-center justify-center overflow-hidden">
        {videoPath ? (
          <>
            <div className="absolute inset-0 z-0">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={videoPoster || undefined}
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src={videoPath} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/50" />
            </div>
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-4">
                {funnel.hero.headline}
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
                {funnel.hero.subheadline}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="absolute inset-0 hero-gradient" />
            <div className="absolute inset-0">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse-glow delay-500" />
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.1] mb-6">
              {funnel.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto">
              {funnel.hero.subheadline}
            </p>
            <p className="mt-6 text-sm text-foreground/50">
              Add <code className="bg-secondary/50 px-2 py-1 rounded">ecommerce-video.mp4</code> to{" "}
              <code className="bg-secondary/50 px-2 py-1 rounded">/public</code> for video hero
            </p>
            </div>
          </>
        )}
      </section>

      {/* Companies Carousel */}
      <CompaniesCarousel
        companies={"companies" in funnel ? [...funnel.companies] : []}
        title="Trusted by e-commerce brands"
      />

      {/* Form Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto">
            <FunnelForm />
          </div>
        </div>
      </section>

      {/* Minimal footer */}
      <div className="mt-auto py-8 border-t border-border/30">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Back to {brand.name}
          </Link>
        </div>
      </div>
    </div>
  );
}
