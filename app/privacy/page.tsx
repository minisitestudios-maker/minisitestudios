import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";

export const metadata = {
  title: `Privacy Policy | ${siteConfig.brand.name}`,
  description: `Privacy policy for ${siteConfig.brand.name}. How we collect, use, and protect your data.`,
};

export default function PrivacyPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-4xl md:text-5xl mb-4">
            Privacy Policy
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
                Information We Collect
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                We collect information you provide directly, such as when you
                contact us via our form, including name, email, phone, and
                message content. We use this to respond to enquiries and deliver
                our services.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-4">
                How We Use Your Information
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                We use your information to communicate with you, provide quotes
                and proposals, and deliver web development and SEO services. We
                do not sell your data to third parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-4">
                Contact
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                For privacy enquiries, contact us at{" "}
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
