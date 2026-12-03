"use client";

import React from "react";
import { SubService } from "@/lib/services-data";

interface ServiceSelectorProps {
  categoryTitle: string;
  services: SubService[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function ServiceSelector({
  categoryTitle,
  services,
  selectedIndex,
  onSelect,
}: ServiceSelectorProps) {
  return (
    <div
      role="group"
      aria-label={`${categoryTitle} services`}
      className="flex flex-wrap gap-2.5"
    >
      {services.map((service, index) => {
        const isSelected = index === selectedIndex;

        return (
          <button
            key={service.title}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(index)}
            className={`min-h-[42px] px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2 ${
              isSelected
                ? "bg-primary-blue text-white border-primary-blue shadow-sm"
                : "bg-background text-foreground/85 border-border hover:border-primary-blue/60 hover:text-primary-blue"
            }`}
          >
            {service.title}
          </button>
        );
      })}
    </div>
  );
}
