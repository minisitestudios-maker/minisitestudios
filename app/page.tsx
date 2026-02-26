import { siteConfig } from "@/config/siteConfig";
import { Hero } from "@/components/sections/Hero";
import { Metrics } from "@/components/sections/Metrics";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { CompaniesCarousel } from "@/components/sections/CompaniesCarousel";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata = {
  title: siteConfig.metadata.title,
  description: siteConfig.metadata.description,
};

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Metrics />
      <div className="section-divider" />
      <ProofStrip />
      <div className="section-divider" />
      <CompaniesCarousel title="Companies we've worked with" />
      <div className="section-divider" />
      <Services />
      <div className="section-divider" />
      <WhyChooseUs />
      <div className="section-divider" />
      <Process />
      <div className="section-divider" />
      <Testimonials />
      <div className="section-divider" />
      <CTABanner />
    </main>
  );
}
