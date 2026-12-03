"use client";

import React, { useState } from "react";
import { ServiceCore } from "@/lib/services-data";
import ServiceSelector from "./ServiceSelector";
import ServiceDetailPanel from "./ServiceDetailPanel";

interface ServiceCategoryProps {
  core: ServiceCore;
}

export default function ServiceCategory({ core }: ServiceCategoryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeService = core.services[selectedIndex] ?? core.services[0];

  return (
    <div className="py-14 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.95fr] gap-10 lg:gap-14 items-start">
        {/* Left Column (~55%): Number, Category Name, Intro & Outlined Pills */}
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="text-sm font-mono font-bold tracking-widest text-primary-blue block">
              {core.number}
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              {core.title}
            </h3>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              {core.tagline}
            </p>
          </div>

          <ServiceSelector
            categoryTitle={core.title}
            services={core.services}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
          />
        </div>

        {/* Right Column (~45%): Dynamic Service Detail Panel */}
        <div>
          <ServiceDetailPanel core={core} service={activeService} />
        </div>
      </div>
    </div>
  );
}
