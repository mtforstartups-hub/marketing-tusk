"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { GrowthEngine } from "@/lib/services-data";
import ServiceFocusAreas from "./ServiceFocusAreas";

interface DynamicServiceExplorerProps {
  engine: GrowthEngine;
  activeServiceId: string;
  onSelectService: (serviceId: string) => void;
}

export default function DynamicServiceExplorer({
  engine,
  activeServiceId,
  onSelectService,
}: DynamicServiceExplorerProps) {
  const activeService =
    engine.services.find((s) => s.id === activeServiceId) ?? engine.services[0];

  return (
    <section
      id={`panel-${engine.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${engine.id}`}
      className="bg-slate-50 dark:bg-slate-900/50 border-b border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (58% -> 7/12) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Category Overview */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-blue">
                <span>GROWTH ENGINE {engine.number}</span>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                <span>{engine.label}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-foreground leading-[1.2]">
                {engine.benefitStatement}
              </h3>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {engine.description}
              </p>
            </div>

            {/* Active Individual Service Detail Card */}
            <div
              key={activeService.id}
              className="rounded-2xl border border-border bg-background p-6 sm:p-8 shadow-sm animate-in fade-in-50 duration-300 motion-reduce:animate-none"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-blue mb-2">
                ACTIVE CAPABILITY
              </p>

              <h4 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                {activeService.title}
              </h4>

              <p className="text-base text-muted-foreground leading-relaxed mb-6">
                {activeService.description}
              </p>

              <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground/80 mb-3">
                  Key Deliverables
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeService.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-primary-blue shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-border">
                <Link
                  href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                  className="max-w-full"
                >
                  <Button
                    variant="outline"
                    className="max-w-full h-auto whitespace-normal text-left border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white font-semibold py-2.5 px-4 transition-colors"
                  >
                    <span>Enquire About {activeService.title}</span>
                    <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column (42% -> 5/12) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <ServiceFocusAreas
              categoryLabel={engine.label}
              services={engine.services}
              activeServiceId={activeService.id}
              onSelectService={onSelectService}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
