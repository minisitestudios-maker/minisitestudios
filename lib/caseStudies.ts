export interface MetricItem {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  snapshot: MetricItem[];
  challenge: string;
  solution: string;
  outcome: string;
  tags: string[];
  goals?: string[];
  whatWeDid?: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "ecommerce-conversion-rebuild",
    title: "E-commerce Conversion Rebuild",
    subtitle:
      "From template limitations to a faster, cleaner buying experience.",
    snapshot: [
      { value: "+47%", label: "Conversion Lift" },
      { value: "1.9s", label: "Load Time" },
      { value: "2x", label: "Organic Growth" },
    ],
    challenge:
      "Slow pages and app-heavy storefront hurting checkout flow.",
    solution:
      "Rebuilt key pages with a performance-first stack and cleaner UX.",
    outcome:
      "Improved speed, reduced friction, and lifted conversions.",
    tags: ["E-commerce", "SEO", "Next.js"],
    goals: [
      "Reduce page load times below 2 seconds across all key routes",
      "Rebuild product and checkout pages with conversion-first UX",
      "Establish technical SEO foundations for organic growth",
      "Remove template constraints limiting speed and flexibility",
    ],
    whatWeDid: [
      "Migrated from a page-builder template to a custom Next.js stack",
      "Rebuilt product listing and product detail pages from scratch",
      "Implemented Core Web Vitals optimisation: image lazy-loading, code splitting, font optimisation",
      "Added structured data (Product schema) for improved search visibility",
      "Redesigned checkout flow to reduce steps and increase trust signals",
      "Integrated GA4 with full e-commerce event tracking",
    ],
  },
  {
    slug: "b2b-lead-gen-landing-system",
    title: "B2B Lead Gen Landing System",
    subtitle: "Campaign-ready landing pages engineered for lead quality.",
    snapshot: [
      { value: "+120%", label: "Lead Volume" },
      { value: "+38%", label: "CTR" },
      { value: "-22%", label: "CPL" },
    ],
    challenge:
      "Paid traffic landing on generic pages with low intent.",
    solution:
      "Built focused funnel pages with tracking and conversion UX.",
    outcome:
      "Higher-quality leads and clearer attribution.",
    tags: ["Landing Pages", "B2B", "Analytics"],
    goals: [
      "Create dedicated landing pages for each paid channel and campaign",
      "Improve lead quality and reduce cost-per-lead",
      "Set up accurate conversion tracking and attribution",
      "Enable rapid iteration through A/B-ready architecture",
    ],
    whatWeDid: [
      "Designed and built a modular landing page system with reusable sections",
      "Aligned page messaging to specific ad copy and audience intent",
      "Implemented GA4 + Google Tag Manager with full conversion event coverage",
      "Built lead capture forms with CRM integration and validation",
      "Added UTM parameter tracking and session-level attribution",
      "Ran initial A/B test on headline variants, improving CTR by 38%",
    ],
  },
  {
    slug: "agency-portfolio-seo-foundation",
    title: "Agency Portfolio & SEO Foundation",
    subtitle: "High-trust presence built to rank and convert.",
    snapshot: [
      { value: "+65%", label: "Engagement" },
      { value: "+40%", label: "Faster Pages" },
      { value: "+30%", label: "Enquiries" },
    ],
    challenge:
      "Outdated design with weak messaging and SEO structure.",
    solution:
      "Modern redesign, tighter copy hierarchy, SEO-first architecture.",
    outcome:
      "More trust, stronger brand clarity, better lead flow.",
    tags: ["Portfolio", "Content", "Design"],
    goals: [
      "Replace an outdated site with a modern, high-trust design",
      "Build solid SEO foundations to improve organic visibility",
      "Strengthen messaging hierarchy and service clarity",
      "Increase enquiry volume from organic and direct traffic",
    ],
    whatWeDid: [
      "Conducted a full UX and SEO audit of the existing site",
      "Designed a clean, editorial layout that positions the agency as a premium studio",
      "Rebuilt the site on Next.js with static generation and optimised metadata",
      "Implemented a logical content hierarchy with proper heading structure",
      "Added service schema, breadcrumbs, and internal linking strategy",
      "Improved page speed scores from 54 to 91 on mobile (Lighthouse)",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
