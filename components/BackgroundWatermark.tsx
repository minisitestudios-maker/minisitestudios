"use client";

import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";

interface BackgroundWatermarkProps {
  /** Logo path - defaults to siteConfig.brand.logoPath */
  logoPath?: string;
  /** Opacity on desktop (0.03–0.06). Default 0.04 */
  opacity?: number;
  /** Opacity on mobile - lower or 0 to hide. Default 0.02 */
  mobileOpacity?: number;
  /** Blur intensity: "sm" | "md". Default "md" */
  blur?: "sm" | "md";
  /** Max width of watermark in px. Default 560 */
  maxWidth?: number;
}

export function BackgroundWatermark({
  logoPath = siteConfig.brand.logoPath,
  opacity = 0.08,
  mobileOpacity = 0.05,
  blur = "sm",
  maxWidth = 560,
}: BackgroundWatermarkProps = {}) {
  const blurClass = blur === "sm" ? "blur-sm" : "blur-md";

  return (
    <div
      className="fixed inset-0 pointer-events-none select-none z-[0] flex items-center justify-center"
      aria-hidden="true"
    >
        <div
          className={`bg-watermark-inner relative flex items-center justify-center w-full min-h-full ${blurClass}`}
          style={
            {
              "--wm-opacity-mobile": mobileOpacity,
              "--wm-opacity-desktop": opacity,
            } as React.CSSProperties
          }
        >
          <Image
            src={logoPath}
            alt=""
            width={maxWidth}
            height={maxWidth}
            className="object-contain w-[min(80vw,360px)] md:w-[min(70vw,560px)] max-h-[70vh] h-auto"
            priority
            unoptimized
          />
        </div>
      </div>
  );
}
