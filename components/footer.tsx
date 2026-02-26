"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Footer() {
  const { brand, footer, contact } = siteConfig;
  const quickLinks = "quickLinks" in footer ? footer.quickLinks : [];
  const legal = "legal" in footer ? footer.legal : [];

  return (
    <footer className="border-t border-white/[0.06] bg-background" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-6">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="flex-shrink-0">
                <Image
                  src={brand.logoPath}
                  alt={brand.name}
                  width={56}
                  height={56}
                  priority
                  className="w-12 h-12 sm:w-14 sm:h-14"
                />
              </div>
              <span className="text-xl font-bold tracking-tight">
                <span className="text-primary">{brand.name.split(" ")[0]}</span>
                <span className="text-foreground/80">
                  {" "}
                  {brand.name.split(" ").slice(1).join(" ")}
                </span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed text-sm">
              {footer.tagline}
            </p>
            <p className="font-display italic text-base text-primary/80">
              &quot;{footer.quote}&quot;
            </p>
          </div>

          {/* Quick Links */}
          {quickLinks.length > 0 && (
            <div className="space-y-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((item: { label: string; href: string }) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center group text-sm"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
              Services
            </h4>
            <ul className="space-y-3">
              {footer.services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center group text-sm"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
              Company
            </h4>
            <ul className="space-y-3">
              {footer.company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center group text-sm"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
              Contact
            </h4>
            <ul className="space-y-4">
              {contact.phone && (
                <li className="flex items-center space-x-3 text-muted-foreground text-sm">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <span>{contact.phone}</span>
                </li>
              )}
              <li className="flex items-center space-x-3 text-muted-foreground text-sm">
                <div className="p-2 rounded-full bg-primary/10">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-muted-foreground text-sm">
                <div className="p-2 rounded-full bg-primary/10">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <span>{contact.location}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.04]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6">
              <p className="text-sm text-muted-foreground">{footer.copyright}</p>
              {legal.length > 0 && (
                <div className="flex gap-4">
                  {legal.map((item: { label: string; href: string }) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{footer.location}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
