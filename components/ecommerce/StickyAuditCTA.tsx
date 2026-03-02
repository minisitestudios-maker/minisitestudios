"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function StickyAuditCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToForm = () => {
    const el = document.getElementById("audit-form-hero");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.06] bg-background/90 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
            <p className="hidden sm:block text-sm text-white/50">
              Free store audit — custom insights for your e-commerce store
            </p>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                onClick={scrollToForm}
                className="flex-1 sm:flex-initial rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold btn-cta-premium group transition-all duration-200 hover:scale-[1.02]"
              >
                Request Free Audit
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button
                asChild
                variant="outline"
                className="hidden sm:inline-flex rounded-xl border-white/[0.1] bg-transparent hover:bg-white/[0.04] text-white/70"
              >
                <a href="/contact">Book Strategy Call</a>
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
