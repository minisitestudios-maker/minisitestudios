import { siteConfig, iconMap } from "@/config/siteConfig";

interface ProofStripProps {
  items?: { label: string; icon: string }[];
}

export function ProofStrip({ items }: ProofStripProps = {}) {
  const proofItems = items ?? siteConfig.proofStrip;

  return (
    <section className="py-14 md:py-16 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-0">
          {proofItems.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <div key={item.label} className="flex items-center gap-3 text-white/40 hover:text-white/60 transition-colors duration-200">
                {i > 0 && (
                  <span className="hidden md:block w-px h-4 bg-white/[0.08] mr-3" aria-hidden="true" />
                )}
                {Icon && <Icon className="h-4 w-4 text-primary/50 flex-shrink-0" />}
                <span className="text-sm font-medium tracking-wide">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
