import {
  Layers,
  Compass,
  Workflow,
  Users,
  BarChart3,
  Cpu,
} from "lucide-react";
import { DIFFERENTIATORS, type DifferentiatorItem } from "@/lib/services-data";

const DIFF_ICONS: Record<DifferentiatorItem["iconName"], typeof Layers> = {
  Layers,
  Compass,
  Workflow,
  Users,
  BarChart3,
  Cpu,
};

export default function MarketingTuskDifferentiators() {
  return (
    <section className="bg-slate-50 dark:bg-slate-900/40 py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary-blue mb-3">
            THE MARKETING TUSK DIFFERENCE
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-foreground leading-tight">
            Built to think strategically. Designed to execute.
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border bg-background rounded-xl overflow-hidden shadow-sm">
          {DIFFERENTIATORS.map((item) => {
            const Icon = DIFF_ICONS[item.iconName];
            return (
              <div
                key={item.id}
                className="p-8 border-r border-b border-border transition-colors duration-200 hover:bg-primary-blue/[0.02] motion-reduce:transition-none"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-primary-blue/20 bg-primary-blue-light text-primary-blue">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
