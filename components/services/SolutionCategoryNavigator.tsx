"use client";

import { Palette, Megaphone, Cpu } from "lucide-react";
import { GROWTH_ENGINES, type GrowthEngineId } from "@/lib/services-data";
import { cn } from "@/lib/utils";

const ENGINE_ICONS: Record<GrowthEngineId, typeof Palette> = {
  "design-branding": Palette,
  "marketing-visibility": Megaphone,
  "tech-enablement": Cpu,
};

interface SolutionCategoryNavigatorProps {
  activeEngineId: GrowthEngineId;
  onSelectEngine: (id: GrowthEngineId) => void;
}

export default function SolutionCategoryNavigator({
  activeEngineId,
  onSelectEngine,
}: SolutionCategoryNavigatorProps) {
  return (
    <section
      id="solutions-navigator"
      className="bg-background pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-12 scroll-mt-20"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary-blue mb-3">
            OUR SOLUTIONS
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-foreground leading-tight mb-5">
            Everything your business needs to launch, market and grow.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Different businesses face different growth challenges. Our
            integrated capabilities bring together specialist expertise across
            design, marketing and technology, creating solutions tailored to
            your business objectives.
          </p>
        </div>

        {/* Editorial Icon-Led Category Navigation */}
        <div
          role="tablist"
          aria-label="Growth engine categories"
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 border-t border-b border-border divide-y md:divide-y-0 md:divide-x divide-border"
        >
          {GROWTH_ENGINES.map((engine) => {
            const Icon = ENGINE_ICONS[engine.id];
            const isActive = engine.id === activeEngineId;

            return (
              <button
                key={engine.id}
                type="button"
                role="tab"
                id={`tab-${engine.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${engine.id}`}
                onClick={() => onSelectEngine(engine.id)}
                className={cn(
                  "group relative flex flex-col items-center text-center px-6 py-7 sm:py-8 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-blue motion-reduce:transition-none",
                  isActive
                    ? "bg-primary-blue/[0.04] dark:bg-primary-blue/10"
                    : "hover:bg-muted/50",
                )}
              >
                <div
                  className={cn(
                    "mb-4 flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-200 motion-reduce:transition-none",
                    isActive
                      ? "border-primary-blue bg-primary-blue text-white shadow-md shadow-primary-blue/20"
                      : "border-border bg-background text-muted-foreground group-hover:border-primary-blue/50 group-hover:text-primary-blue",
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <span
                  className={cn(
                    "text-lg font-semibold tracking-tight transition-colors duration-200 motion-reduce:transition-none",
                    isActive
                      ? "text-primary-blue"
                      : "text-foreground group-hover:text-primary-blue",
                  )}
                >
                  {engine.label}
                </span>

                <span className="mt-1 text-sm text-muted-foreground">
                  {engine.supportingLabel}
                </span>

                {/* Subtle active indicator bar */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-[3px] bg-primary-blue transition-transform duration-200 origin-center motion-reduce:transition-none",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
