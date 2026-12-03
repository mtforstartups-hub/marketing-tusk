"use client";

import React from "react";
import { serviceCores } from "@/lib/services-data";
import ServiceCategory from "./ServiceCategory";

export default function ServicesCatalogue() {
  return (
    <section
      id="service-catalogue"
      className="py-20 md:py-28 bg-background scroll-mt-20 border-b border-border/60"
    >
      <div className="container mx-auto px-4">
        {/* Section Introduction */}
        <div className="max-w-3xl mb-10 md:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue mb-3">
            OUR CAPABILITIES
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
            Our Services.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Three complementary growth engines designed to strengthen your
            brand, increase visibility, generate opportunities and build the
            systems required to scale.
          </p>
        </div>

        {/* Vertically Stacked Service Groups with Thin Horizontal Dividers */}
        <div className="divide-y divide-border border-t border-b border-border">
          {serviceCores.map((core) => (
            <ServiceCategory key={core.slug} core={core} />
          ))}
        </div>

        {/* Crawlable SSR index of all 21 services and descriptions */}
        <div className="sr-only" aria-hidden="true">
          {serviceCores.map((core) => (
            <div key={core.slug}>
              <h3>{core.title}</h3>
              <p>{core.description}</p>
              <ul>
                {core.services.map((service) => (
                  <li key={service.title}>
                    <strong>{service.title}</strong>: {service.description}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
