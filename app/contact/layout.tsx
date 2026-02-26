import type { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: `Request Proposal | ${siteConfig.brand.name}`,
  description:
    "Request a proposal or book a free strategy call. No pressure — straight conversation about your goals. Melbourne-based web development and SEO agency.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
