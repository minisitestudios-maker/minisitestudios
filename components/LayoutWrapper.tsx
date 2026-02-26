"use client";

import { usePathname } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { BackgroundWatermark } from "@/components/BackgroundWatermark";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFunnelPage = pathname === "/ecommerce";
  const isHomePage = pathname === "/";

  if (isFunnelPage) {
    return <main>{children}</main>;
  }

  return (
    <>
      {isHomePage && <BackgroundWatermark />}
      <Navigation />
      <main className="relative z-10">{children}</main>
      <Footer />
    </>
  );
}
