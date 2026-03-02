"use client";

import Link from "next/link";
import Image from "next/image";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { siteConfig } from "@/config/siteConfig";

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      setMobileMenuOpen(false);
      const isHashLink = href.startsWith("/#");
      if (!isHashLink) return;

      const sectionId = href.replace("/#", "");

      if (pathname === "/") {
        e.preventDefault();
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [pathname]
  );

  const { brand, navigation, navCtaLabel } = siteConfig;

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_1px_0_rgba(255,255,255,0.04)]"
          : "bg-background/40 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] md:h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 sm:gap-4 min-h-[48px] shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
          >
            <Image
              src={brand.logoPath}
              alt={brand.name}
              width={80}
              height={80}
              priority
              className="transition-transform duration-300 hover:scale-[1.02] object-contain w-14 h-14 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] lg:w-20 lg:h-20"
            />
            <span className="text-lg md:text-xl font-bold tracking-tight hidden sm:block">
              <span className="text-primary">{brand.name.split(" ")[0]}</span>
              <span className="text-foreground/80">
                {" "}
                {brand.name.split(" ").slice(1).join(" ")}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href.startsWith("/#") && pathname === "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`group relative py-2 text-sm font-medium tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded px-1 ${
                    isActive && !item.href.startsWith("/#")
                      ? "text-primary"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-primary rounded-full transition-all duration-300 ease-out ${
                      isActive && !item.href.startsWith("/#")
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
            <Button
              asChild
              className="ml-2 font-semibold bg-primary hover:bg-primary text-primary-foreground rounded-xl px-5 h-9 text-sm shadow-md shadow-primary/15 transition-all duration-200 hover:shadow-primary/25 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Link href="/contact">{navCtaLabel}</Link>
            </Button>
          </div>

          {/* Mobile: CTA + Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <Button
              asChild
              size="sm"
              className="font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-4 h-9 text-sm shrink-0"
            >
              <Link href="/contact">{navCtaLabel}</Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-10 w-10 min-w-[44px] min-h-[44px] rounded-lg text-foreground hover:text-primary hover:bg-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 touch-manipulation"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden />
              ) : (
                <Menu className="h-6 w-6" aria-hidden />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-over Menu - portaled to body after mount to avoid hydration mismatch */}
      {mounted &&
        createPortal(
          <div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className={`lg:hidden fixed inset-0 z-[9999] transition-opacity duration-300 ${
              mobileMenuOpen
                ? "opacity-100 visible"
                : "opacity-0 invisible pointer-events-none"
            }`}
          >
        {/* Backdrop */}
        <button
          type="button"
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close menu"
        />

        {/* Slide-over Panel */}
        <div
          className={`absolute top-0 right-0 left-0 sm:left-auto h-full w-full sm:w-auto sm:max-w-xs bg-background/98 backdrop-blur-xl border-l border-border/50 shadow-2xl transition-transform duration-300 ease-out will-change-transform ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full pt-16 sm:pt-20 pb-8 px-6">
            {/* Close button for mobile - visible when menu is open */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 h-10 w-10 min-w-[44px] min-h-[44px] rounded-lg text-foreground hover:text-primary hover:bg-primary/10 touch-manipulation"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" aria-hidden />
            </Button>
            <nav className="flex flex-col gap-2 sm:gap-3 flex-1 min-h-0 overflow-y-auto">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block py-3 px-4 rounded-lg text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background shrink-0 ${
                    pathname === item.href ||
                    (item.href.startsWith("/#") && pathname === "/")
                      ? "text-primary bg-primary/10"
                      : "text-foreground/80 hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="pt-6 mt-6 border-t border-border/50 shrink-0">
              <Button
                asChild
                className="w-full font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-11"
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {navCtaLabel}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>,
          document.body
        )}
    </nav>
  );
}
