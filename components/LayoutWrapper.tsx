"use client";

import { usePathname } from "next/navigation";
import { AppNavBar } from "@/components/navbar";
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
      <AppNavBar />
      <main className="relative z-10 pt-20 sm:pt-24">{children}</main>
      <Footer />
    </>
  );
}
