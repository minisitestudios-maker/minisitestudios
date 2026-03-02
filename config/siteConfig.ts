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
  RefreshCw,
  Gauge,
  Headphones,
  Target,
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
  RefreshCw,
  Gauge,
  Headphones,
  Target,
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

export interface BenefitConfig {
  title: string;
  description: string;
  icon: string;
}

export interface PricingFeatureGroup {
  category: string;
  items: string[];
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  subtitle?: string;
  featureGroups: PricingFeatureGroup[];
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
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

  navCtaLabel: "Book a Call",

  navigation: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ] as NavItem[],

  hero: {
    tagline: "Premium Web Development Studio",
    headline: "We build websites that actually convert visitors into customers.",
    subheadline:
      "Custom-coded, blazing-fast websites with SEO baked in from day one. No templates, no bloat — just clean code that drives leads and revenue.",
    ctaPrimary: { label: "Book a Free Strategy Call", href: "/contact" },
    ctaSecondary: { label: "See Our Work", href: "/work" },
    trustSignals: [
      "Fast delivery",
      "Unlimited revisions",
      "Conversion-focused",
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

  benefits: [
    {
      title: "Launch in 3 Days",
      description: "We move fast. Your site can be live in as little as 3 business days — no endless design cycles.",
      icon: "Rocket",
    },
    {
      title: "Unlimited Revisions",
      description: "Not happy with something? We'll revise until it's exactly right. No extra charges, no awkward conversations.",
      icon: "RefreshCw",
    },
    {
      title: "Conversion-Focused Layout",
      description: "Every section, button, and headline is designed to drive action — not just look pretty.",
      icon: "Target",
    },
    {
      title: "Speed + SEO Best Practices",
      description: "Built on Next.js with Core Web Vitals optimized. Your site loads fast and ranks well from day one.",
      icon: "Gauge",
    },
    {
      title: "Tracking + Analytics Setup",
      description: "GA4, conversion events, and UTM tracking configured so you know exactly what's working.",
      icon: "BarChart3",
    },
    {
      title: "Ongoing Support Option",
      description: "Need changes after launch? We offer ongoing maintenance and iterative improvements.",
      icon: "Headphones",
    },
  ] as BenefitConfig[],

  pricing: [
    {
      name: "Starter",
      price: "$2,500",
      description: "A professional, conversion-ready website built to establish credibility and capture leads.",
      featureGroups: [
        {
          category: "Strategy",
          items: ["Brand & audience positioning", "Conversion-focused site map"],
        },
        {
          category: "Design & Build",
          items: ["Core conversion website", "Hand-coded in Next.js", "Mobile-first responsive layout"],
        },
        {
          category: "SEO Foundations",
          items: ["Technical SEO setup", "Metadata & Open Graph", "Core Web Vitals optimized"],
        },
        {
          category: "Launch Support",
          items: ["Structured revision process", "Analytics integration", "Launch in 5 business days"],
        },
      ],
      ctaLabel: "Get Started",
      ctaHref: "/contact",
    },
    {
      name: "Growth – Lead Generation System",
      price: "$5,000",
      description: "Turn your website into a lead generation engine with conversion-driven architecture.",
      subtitle: "Built to convert traffic into qualified leads",
      featureGroups: [
        {
          category: "Conversion Strategy",
          items: ["Lead funnel architecture", "A/B-ready page structure", "Conversion-optimized layouts"],
        },
        {
          category: "SEO & Tracking",
          items: ["Advanced technical SEO", "GA4 + conversion tracking", "UTM attribution setup"],
        },
        {
          category: "Performance Optimization",
          items: ["Core Web Vitals tuning", "Speed optimization", "Image & asset pipeline"],
        },
        {
          category: "Post-Launch Support",
          items: ["Unlimited revisions", "30 days ongoing support", "Launch in 3 business days"],
        },
      ],
      highlighted: true,
      ctaLabel: "Book a Call",
      ctaHref: "/contact",
    },
    {
      name: "Authority Build",
      price: "$10,000+",
      description: "A full-service performance partnership for brands that demand authority and results.",
      featureGroups: [
        {
          category: "Authority Strategy",
          items: ["Authority-driven multi-page ecosystem", "Competitive positioning audit", "Content & conversion architecture"],
        },
        {
          category: "Design & Experience",
          items: ["Custom animations & interactions", "Premium visual design system", "E-commerce / complex integrations"],
        },
        {
          category: "SEO & Data",
          items: ["Full technical SEO audit", "Schema markup & structured data", "A/B testing setup"],
        },
        {
          category: "Ongoing Partnership",
          items: ["Unlimited revisions", "Priority launch timeline", "90 days dedicated support"],
        },
      ],
      ctaLabel: "Apply for Build",
      ctaHref: "/contact",
    },
  ] as PricingTier[],

  faq: [
    {
      question: "How long does a typical project take?",
      answer: "Most projects launch within 3–10 business days depending on scope. Our Starter package delivers in 5 days, Growth in 3 days. Complex builds are scoped individually with a clear timeline upfront.",
    },
    {
      question: "How do unlimited revisions work?",
      answer: "On our Growth and Scale plans, you can request as many revisions as needed until you're 100% satisfied. We don't charge extra and we don't drag our feet. Your satisfaction is the finish line.",
    },
    {
      question: "What do you need from me to get started?",
      answer: "Typically: your brand assets (logo, colors, fonts), content or copy direction, and access to any existing platforms. We'll guide you through everything on our kickoff call — no homework required.",
    },
    {
      question: "Who owns the website and code?",
      answer: "You do. 100%. Once the project is delivered and paid in full, all code, design assets, and content belong to you. No lock-in, no hostage situations.",
    },
    {
      question: "Do you handle hosting and deployment?",
      answer: "Yes. We deploy on Vercel for optimal performance and handle the entire setup. Hosting costs are minimal (often free for most sites) and we'll walk you through everything.",
    },
    {
      question: "What about analytics and tracking?",
      answer: "Every build includes GA4 setup and basic conversion tracking. On Growth and Scale plans, we configure full event tracking, UTM attribution, and goal funnels so you can measure ROI from day one.",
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
