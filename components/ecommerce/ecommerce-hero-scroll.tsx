"use client";

import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function EcommerceHeroScroll() {
  return (
    <section className="w-full overflow-x-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
              Performance-Driven eCommerce Websites
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/70">
              Scroll to see the experience — fast, clean, and built to convert.
            </p>
          </>
        }
      >
        <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-[#0B0F1A] to-[#0E1C2F] rounded-2xl">
          <div className="w-[90%] max-w-5xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="h-3 w-24 bg-emerald-400 rounded-full"></div>
              <div className="flex gap-2">
                <div className="h-3 w-12 bg-white/20 rounded"></div>
                <div className="h-3 w-12 bg-white/20 rounded"></div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="h-20 bg-white/10 rounded-xl"></div>
              <div className="h-20 bg-white/10 rounded-xl"></div>
              <div className="h-20 bg-white/10 rounded-xl"></div>
            </div>
            <div className="flex flex-wrap justify-between gap-2 mt-6 text-sm text-emerald-400">
              <div>+47% Conversion</div>
              <div>1.9s Load</div>
              <div>2x Revenue</div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
