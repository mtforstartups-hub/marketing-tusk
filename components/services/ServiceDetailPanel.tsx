"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ServiceCore, SubService, toServiceAnchor } from "@/lib/services-data";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ServiceDetailPanelProps {
  core: ServiceCore;
  service: SubService;
}

export default function ServiceDetailPanel({
  core,
  service,
}: ServiceDetailPanelProps) {
  const contactHref = `/contact?service=${encodeURIComponent(
    service.title
  )}&category=${encodeURIComponent(core.title)}`;
  const learnMoreHref = `/services/${core.slug}#${toServiceAnchor(
    service.title
  )}`;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
      {/* Category Overview */}
      <p className="text-sm text-muted-foreground leading-relaxed">
        {core.description}
      </p>

      <hr className="my-5 border-border" />

      {/* Dynamic Selected Service Detail */}
      <div
        key={service.title}
        aria-live="polite"
        className="min-h-[260px] flex flex-col justify-between animate-in fade-in-50 duration-200"
      >
        <div>
          <h4 className="text-xl md:text-2xl font-bold text-foreground mb-2.5">
            {service.title}
          </h4>

          <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
            {service.description}
          </p>

          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
            Key Deliverables
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-6">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-foreground/90"
              >
                <CheckCircle2 className="h-4 w-4 text-primary-blue flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contextual CTA + Verified Learn More Route */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/60">
          <Link href={contactHref}>
            <Button className="bg-primary-blue hover:bg-primary-blue-dark font-semibold">
              {service.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>

          <Link
            href={learnMoreHref}
            className="inline-flex items-center text-sm font-semibold text-foreground/80 hover:text-primary-blue transition-colors"
          >
            Learn More
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
