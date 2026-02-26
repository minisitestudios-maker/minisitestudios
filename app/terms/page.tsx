import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";

export const metadata = {
  title: `Terms of Service | ${siteConfig.brand.name}`,
  description: `Terms of service for ${siteConfig.brand.name}. Terms and conditions for our web development and SEO services.`,
};

export default function TermsPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-4xl md:text-5xl mb-4">
            Terms of Service
          </h1>
          <p className="text-foreground/60">
            Last updated: February 2026
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="prose prose-invert prose-primary max-w-none space-y-8">
            <div>
              <h2 className="font-display text-xl font-semibold mb-4">
                Services
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                {siteConfig.brand.name} provides custom web development, SEO,
                and related digital services. Specific terms are agreed in
                individual project proposals and contracts.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-4">
                Intellectual Property
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                Upon final payment, clients receive ownership of deliverables as
                specified in the project agreement. We retain the right to
                showcase completed work in our portfolio unless otherwise
                agreed.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-4">
                Contact
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                For questions about these terms, contact us at{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-primary hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-block mt-12 text-primary hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
