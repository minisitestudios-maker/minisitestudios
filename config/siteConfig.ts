import type { LucideIcon } from "lucide-react";
import {
  Zap,
  Search,
  Smartphone,
  Layout,
  Code2,
  ShoppingCart,
  Wrench,
  BarChart3,
  ClipboardList,
  Palette,
  Rocket,
  TrendingUp,
  Shield,
  Globe,
} from "lucide-react";

// Icon map for config-driven icons
export const iconMap: Record<string, LucideIcon> = {
  Zap,
  Search,
  Smartphone,
  Layout,
  Code2,
  ShoppingCart,
  Wrench,
  BarChart3,
  ClipboardList,
  Palette,
  Rocket,
  TrendingUp,
  Shield,
  Globe,
};

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroConfig {
  tagline?: string;
  headline: string;
  subheadline: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  trustSignals: string[];
}

export interface ProofItem {
  label: string;
  icon: string;
}

export interface ServiceConfig {
  id?: string;
  title: string;
  description: string;
  features?: string[];
  icon: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  details?: string[];
}

export interface TestimonialConfig {
  text: string;
  name: string;
  role: string;
  rating?: number;
}

export interface CaseStudyConfig {
  title: string;
  description: string;
  image?: string;
  tags?: string[];
  href?: string;
}

export interface ContactInfo {
  phone?: string;
  email: string;
  location: string;
}

export interface FormFieldConfig {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "url" | "select" | "textarea";
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
}

export type FunnelFormFieldConfig = FormFieldConfig;

export const siteConfig = {
  brand: {
    name: "Minisite Studios",
    tagline: "Custom-coded websites + SEO that drive leads",
    logoPath: "/minisite logo trans.png",
    faviconPath: "/minisite logo trans.png",
  },

  theme: {
    primaryColor: "#009688",
    secondaryColor: "#263238",
    accentColor: "#2196f3",
    backgroundColor: "#0f1419",
    foregroundColor: "#f5f5f5",
  },

  navCtaLabel: "Get a free store audit",

  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],

  hero: {
    tagline: "Results-Driven Web Development & SEO",
    headline: "Websites that convert. SEO that ranks. Revenue that grows.",
    subheadline:
      "Custom-coded websites and technical SEO built for businesses that measure success in leads and sales. No templates. No fluff. Just results.",
    ctaPrimary: { label: "Request Proposal", href: "/contact" },
    ctaSecondary: { label: "Free Strategy Call", href: "/contact" },
    trustSignals: [
      "Fast load speed",
      "SEO-first",
      "Mobile optimized",
      "No templates",
    ],
  } as HeroConfig,

  proofStrip: [
    { label: "Lightning-fast performance", icon: "Zap" },
    { label: "Technical SEO foundations", icon: "Search" },
    { label: "Conversion-first design", icon: "Layout" },
    { label: "Built in Next.js", icon: "Code2" },
  ] as ProofItem[],

  metrics: [
    { value: "+47%", label: "Avg. Conversion Increase" },
    { value: "+120%", label: "Traffic Growth" },
    { value: "24/7", label: "Sales Engine" },
    { value: "5+", label: "Industries Served" },
  ],

  clientLogos: [
    { name: "Client", logo: "/logos/711269_257639.webp" },
    { name: "Client", logo: "/logos/245160835_606457854052133_8659615371445079537_n.jpg" },
    { name: "Client", logo: "/logos/goy_0.j9DqcrXM52B2mdFRJ.png" },
    { name: "Client", logo: "/logos/Kogan.com+Logo.webp" },
    { name: "Client", logo: "/logos/DataMesh_logo_NoTM_384x60px.png" },
    { name: "Client", logo: "/logos/hikepos.png" },
    { name: "Client", logo: "/logos/BuyersCircle-logo-fullColour-rgb_Sml.png" },
    { name: "Client", logo: "/logos/logoo.png" },
  ],

  whyChooseUs: [
    { title: "No templates", description: "Every site is custom-coded. No page builder bloat, no theme limitations." },
    { title: "Built for speed & SEO", description: "Technical foundations that rank. Core Web Vitals optimized from day one." },
    { title: "Conversion-first UX", description: "Every element drives action. We design for leads, not aesthetics alone." },
    { title: "Transparent reporting", description: "Clear analytics, attribution, and performance dashboards. No black boxes." },
    { title: "Direct developer access", description: "Work with the people building your site. No account manager middlemen." },
  ],

  services: [
    {
      id: "custom-websites",
      title: "Custom Websites",
      description: "Fast, hand-coded sites built in Next.js — no bloated page builders. Clean code, better performance, easier to maintain.",
      features: ["Next.js & React", "TailwindCSS", "Fully responsive"],
      icon: "Code2",
    },
    {
      id: "seo",
      title: "SEO",
      description: "Technical SEO and content strategy that actually ranks. Foundations that compound over time.",
      features: ["Technical audits", "On-page optimization", "Content strategy"],
      icon: "Search",
    },
    {
      id: "landing-pages",
      title: "Landing Pages",
      description: "Conversion-focused landing pages for ads, campaigns, or product launches.",
      features: ["A/B ready", "Fast load times", "Clear CTAs"],
      icon: "Layout",
    },
    {
      id: "ecommerce",
      title: "E-commerce Builds",
      description: "Custom e-commerce solutions that convert. Fast checkout, product SEO, and scalable architecture.",
      features: ["Shopify / custom", "Product page SEO", "Checkout optimization"],
      icon: "ShoppingCart",
    },
    {
      id: "maintenance",
      title: "Maintenance & Iterations",
      description: "Ongoing support, updates, and iterative improvements to keep your site performing.",
      features: ["Security updates", "Content updates", "Performance tweaks"],
      icon: "Wrench",
    },
    {
      id: "analytics",
      title: "Analytics & Tracking",
      description: "Proper tracking setup so you know what's working. GA4, conversion events, and attribution.",
      features: ["GA4 setup", "Conversion tracking", "UTM best practices"],
      icon: "BarChart3",
    },
  ] as ServiceConfig[],

  process: [
    {
      step: 1,
      title: "Discovery",
      description: "Deep dive into your business, goals, and competitive landscape. We identify what success looks like.",
      details: ["Stakeholder interviews", "Goal definition", "Success metrics"],
    },
    {
      step: 2,
      title: "Audit",
      description: "Technical audit of your current site. We find opportunities in SEO, speed, and conversion.",
      details: ["Technical SEO audit", "Performance analysis", "Conversion mapping"],
    },
    {
      step: 3,
      title: "Build",
      description: "Custom development with clean code. SEO and performance built in from day one.",
      details: ["Design direction", "Development", "Content integration"],
    },
    {
      step: 4,
      title: "Launch",
      description: "Go live with confidence. Analytics, tracking, and monitoring configured.",
      details: ["Quality assurance", "Analytics setup", "Soft launch"],
    },
    {
      step: 5,
      title: "Scale",
      description: "Ongoing optimization. Your site gets better over time with data-driven improvements.",
      details: ["Performance monitoring", "Conversion optimization", "Iterative growth"],
    },
  ] as ProcessStep[],

  testimonials: [
    {
      text: "Minisite Studios rebuilt our site from scratch. Load times dropped, and we've seen a 40% increase in contact form submissions.",
      name: "Sarah M.",
      role: "Client, B2B Services",
      rating: 5,
    },
    {
      text: "Finally, a developer who gets SEO. Our rankings improved within weeks of launch, and the site actually converts.",
      name: "James L.",
      role: "Client, E-commerce",
      rating: 5,
    },
    {
      text: "Professional, fast, and no corporate fluff. Exactly what we needed for our agency site.",
      name: "Emma R.",
      role: "Client, Creative Agency",
      rating: 5,
    },
    {
      text: "The landing page they built for our product launch outperformed our previous agency's work by 3x.",
      name: "David K.",
      role: "Client, SaaS",
      rating: 5,
    },
  ] as TestimonialConfig[],

  caseStudies: [
    {
      title: "E-commerce Store Refresh",
      description: "Full redesign and SEO overhaul for an online retailer. 2x organic traffic in 6 months.",
      tags: ["E-commerce", "SEO", "Next.js"],
      href: "#",
    },
    {
      title: "B2B Lead Generation Site",
      description: "Conversion-focused B2B site with targeted landing pages for paid campaigns.",
      tags: ["Landing Pages", "B2B", "Analytics"],
      href: "#",
    },
    {
      title: "Agency Portfolio",
      description: "Modern portfolio site with case studies, blog, and clear service pages.",
      tags: ["Portfolio", "Content", "Design"],
      href: "#",
    },
  ] as CaseStudyConfig[],

  about: {
    story:
      "Minisite Studios was founded on a simple idea: websites should be fast, focused, and built to convert. We skip the bloat, the templates, and the endless design cycles. Instead, we build custom-coded sites with SEO foundations that actually rank.",
    whyUs: [
      "No page builders or bloated themes — clean, maintainable code",
      "SEO built in from day one, not bolted on later",
      "Conversion-focused design, not just pretty pixels",
      "Direct communication, no account manager middlemen",
      "Ongoing support when you need it",
    ],
  },

  contact: {
    phone: "",
    email: "hello@minisitestudios.com",
    location: "Melbourne, Australia",
    formFields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your name", required: true },
      { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "Your phone", required: true },
      { name: "location", label: "Location", type: "text", placeholder: "Melbourne, Sydney, etc.", required: true },
      { name: "message", label: "Tell us about your project", type: "textarea", placeholder: "What are you looking to achieve?", required: true },
    ] as FormFieldConfig[],
    whatHappensNext: [
      "We'll review your enquiry and get back within 24 hours.",
      "We'll schedule a free strategy call to discuss your goals.",
      "You'll receive a clear quote with no hidden costs.",
    ],
  },

  ctaBanner: {
    headline: "Ready to Turn Your Website Into a Revenue Machine?",
    subheadline: "Request a proposal or book a free strategy call. No pressure — just a straight conversation about your goals and how we can hit them.",
    buttonLabel: "Request Proposal",
    buttonHref: "/contact",
  },

  footer: {
    tagline: "Custom-coded websites + SEO that drive leads.",
    quote: "Fast. Focused. Built to convert.",
    services: [
      { label: "Custom Websites", href: "/services#custom-websites" },
      { label: "SEO", href: "/services#seo" },
      { label: "Landing Pages", href: "/services#landing-pages" },
      { label: "E-commerce", href: "/services#ecommerce" },
    ],
    company: [
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    quickLinks: [
      { label: "Request Proposal", href: "/contact" },
      { label: "E-commerce Solutions", href: "/ecommerce" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
    socialLinks: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Twitter", href: "https://twitter.com" },
    ],
    copyright: "© 2026 Minisite Studios. All rights reserved.",
    location: "Melbourne, Australia",
  },

  faq: [
    {
      question: "How long does a typical project take?",
      answer: "Most custom website projects run 6–12 weeks from discovery to launch, depending on scope. We'll give you a clear timeline in your proposal.",
    },
    {
      question: "Do you work with existing sites or only build from scratch?",
      answer: "Both. We audit and improve existing sites, or build new ones. Many clients come to us for redesigns and technical overhauls.",
    },
    {
      question: "What's included in your SEO work?",
      answer: "Technical audits, on-page optimization, metadata, schema markup, sitemaps, and tracking setup. We focus on foundations that compound over time.",
    },
    {
      question: "Do you offer ongoing support?",
      answer: "Yes. Maintenance, updates, and iterative improvements are available. Many clients work with us long-term for scaling and optimization.",
    },
  ],

  metadata: {
    title: "Minisite Studios | Custom Websites + SEO That Drive Leads",
    description:
      "Minisite Studios builds fast, custom-coded websites with SEO foundations that compound over time. Web development and SEO agency in Melbourne, Australia.",
    siteUrl: "https://minisitestudios.com",
    ogImage: "/minisite logo trans.png",
    twitterHandle: "@minisitestudios",
    keywords: [
      "web development",
      "SEO agency",
      "custom websites",
      "Melbourne",
      "Australia",
      "conversion optimization",
      "Next.js",
      "landing pages",
      "e-commerce",
    ],
  },

  funnel: {
    slug: "ecommerce",
    videoPath: "",
    videoPoster: "",
    hero: {
      headline: "Turn your store into a conversion machine",
      subheadline:
        "E-commerce sites that load fast, rank for product searches, and convert visitors into customers. Built for store owners who want results, not templates.",
      ctaLabel: "Get a free store audit",
    },
    companies: [
      { name: "Client", logo: "/logos/711269_257639.webp" },
      { name: "Client", logo: "/logos/245160835_606457854052133_8659615371445079537_n.jpg" },
      { name: "Client", logo: "/logos/goy_0.j9DqcrXM52B2mdFRJ.png" },
      { name: "Client", logo: "/logos/Kogan.com+Logo.webp" },
      { name: "Client", logo: "/logos/DataMesh_logo_NoTM_384x60px.png" },
      { name: "Client", logo: "/logos/hikepos.png" },
      { name: "Client", logo: "/logos/BuyersCircle-logo-fullColour-rgb_Sml.png" },
      { name: "Client", logo: "/logos/logoo.png" },
    ],
    valueProps: [
      {
        title: "Product page SEO",
        description: "Get your products ranking. Technical SEO and schema markup so Google knows what you're selling.",
        icon: "Search",
      },
      {
        title: "Fast checkout experience",
        description: "Abandoned carts kill sales. We optimize checkout flows and page speed so customers complete purchases.",
        icon: "Zap",
      },
      {
        title: "Conversion optimization",
        description: "Clear CTAs, trust signals, and data-driven tweaks that increase average order value and repeat purchases.",
        icon: "TrendingUp",
      },
      {
        title: "Built to scale",
        description: "No clunky themes. Custom architecture that grows with your catalog and traffic.",
        icon: "Rocket",
      },
    ],
    formTitle: "Get your free store audit",
    formDescription: "Tell us about your store and we'll send you a quick audit — no obligation.",
    ctaButtonLabel: "Request Free Audit",
  },

  funnelFormFields: [
    { name: "name", label: "Your Name", type: "text", placeholder: "Your name", required: true },
    { name: "email", label: "Email", type: "email", placeholder: "you@yourstore.com", required: true },
    { name: "phone", label: "Phone", type: "tel", placeholder: "Your phone", required: false },
    { name: "storeUrl", label: "Store URL", type: "url", placeholder: "https://yourstore.com", required: true },
    {
      name: "monthlyRevenue",
      label: "Monthly Revenue",
      type: "select",
      required: false,
      options: [
        { value: "", label: "Select range" },
        { value: "0-10k", label: "Under $10k" },
        { value: "10k-50k", label: "$10k - $50k" },
        { value: "50k-100k", label: "$50k - $100k" },
        { value: "100k+", label: "$100k+" },
      ],
    },
    { name: "message", label: "Tell us about your goals", type: "textarea", placeholder: "What's holding your store back?", required: false },
  ] as FunnelFormFieldConfig[],
} as const;

export type SiteConfig = typeof siteConfig;
