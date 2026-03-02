import { siteConfig } from "@/config/siteConfig";
import { EcommerceLanding } from "@/components/ecommerce/EcommerceLanding";

export const metadata = {
  title: `E-Commerce Stores Built to Convert | ${siteConfig.brand.name}`,
  description:
    "Custom e-commerce stores engineered for speed, SEO, and conversions. Get a free store audit with personalised insights. Fast delivery, no lock-in.",
};

export default function EcommercePage() {
  return <EcommerceLanding />;
}
