"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceItem } from "@/lib/services-data";
import { cn } from "@/lib/utils";

interface ServiceFocusAreasProps {
  categoryLabel: string;
  services: ServiceItem[];
  activeServiceId: string;
  onSelectService: (serviceId: string) => void;
}

export default function ServiceFocusAreas({
  categoryLabel,
  services,
  activeServiceId,
  onSelectService,
}: ServiceFocusAreasProps) {
  const activeService =
    services.find((s) => s.id === activeServiceId) ?? services[0];

  return (
    <aside
      aria-label={`${categoryLabel} focus areas`}
      className="rounded-2xl border border-border bg-card shadow-sm p-6 sm:p-8"
    >
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          FOCUS AREAS
        </p>
        <span className="text-xs font-medium text-primary-blue">
          {services.length} Services
        </span>
      </div>

      <ul className="space-y-1.5 mb-7" role="listbox" aria-label={`${categoryLabel} services`}>
        {services.map((service) => {
          const isSelected = service.id === activeService.id;
          return (
            <li key={service.id} role="option" aria-selected={isSelected}>
              <button
                type="button"
                onClick={() => onSelectService(service.id)}
                className={cn(
                  "group w-full flex items-center justify-between gap-3 rounded-lg px-3.5 py-3 text-left text-sm sm:text-[15px] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue motion-reduce:transition-none",
                  isSelected
                    ? "bg-primary-blue text-white shadow-sm"
                    : "text-foreground hover:bg-muted hover:text-primary-blue",
                )}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-150 motion-reduce:transition-none",
                      isSelected
                        ? "text-white translate-x-0.5"
                        : "text-primary-blue/70 group-hover:translate-x-0.5 group-hover:text-primary-blue",
                    )}
                    aria-hidden="true"
                  />
                  <span className="truncate">{service.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="pt-5 border-t border-border">
        <p className="text-xs text-muted-foreground mb-3">
          Selected:{" "}
          <span className="font-semibold text-foreground">
            {activeService.title}
          </span>
        </p>
        <Link
          href={`/contact?service=${encodeURIComponent(activeService.title)}`}
          className="block"
        >
          <Button className="w-full bg-primary-blue hover:bg-primary-blue-dark text-white font-semibold py-5 transition-colors">
            {activeService.ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>
    </aside>
  );
}
