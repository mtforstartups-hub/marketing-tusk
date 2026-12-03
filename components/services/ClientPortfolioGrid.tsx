"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CLIENT_PORTFOLIO,
  type PortfolioCategory,
} from "@/lib/services-data";
import { cn } from "@/lib/utils";

const CATEGORIES: PortfolioCategory[] = [
  "All",
  "Startups & Emerging Ventures",
  "Established Businesses & Enterprises",
  "Capital Markets & Financial Services",
];

const INITIAL_VISIBLE = 10;
const LOAD_INCREMENT = 10;

export default function ClientPortfolioGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);

  const filteredClients = useMemo(() => {
    if (selectedCategory === "All") return CLIENT_PORTFOLIO;
    return CLIENT_PORTFOLIO.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const visibleClients = filteredClients.slice(0, visibleCount);
  const hasMore = visibleCount < filteredClients.length;

  const handleCategoryChange = (category: PortfolioCategory) => {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <section className="bg-background py-20 sm:py-24 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary-blue mb-3">
            OUR SOLUTIONS IN ACTION
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-foreground leading-tight mb-4">
            Real businesses. Meaningful challenges. Integrated solutions.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            From emerging ventures to established organisations, we bring
            strategic thinking, creative excellence and execution capabilities
            to every engagement.
          </p>
        </div>

        {/* Category Filter */}
        <div
          role="group"
          aria-label="Filter client portfolio by business segment"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-12"
        >
          {CATEGORIES.map((category) => {
            const isActive = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(category)}
                className={cn(
                  "px-4 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue motion-reduce:transition-none",
                  isActive
                    ? "border-primary-blue bg-primary-blue text-white"
                    : "border-border bg-card text-muted-foreground hover:border-primary-blue/50 hover:text-foreground",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Logo Grid: 2 cols mobile, 3 cols tablet, 5 cols desktop */}
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {visibleClients.map((client) => (
            <Link
              key={client.id}
              href={`/contact?ref=${encodeURIComponent(client.name)}`}
              className="group relative flex flex-col items-center justify-between rounded-xl border border-border bg-card p-5 sm:p-6 min-h-[168px] overflow-hidden transition-all duration-300 hover:border-primary-blue/50 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue motion-reduce:transition-none"
            >
              {/* Subtle top accent on hover */}
              <div
                className="absolute inset-x-0 top-0 h-0.5 bg-primary-blue scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left motion-reduce:transition-none"
                aria-hidden="true"
              />

              <div className="flex-1 flex items-center justify-center w-full py-2">
                <div className="relative h-14 w-32 flex items-center justify-center rounded-md bg-white/95 dark:bg-white px-3 py-1.5">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={120}
                    height={56}
                    className="max-h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              </div>

              <div className="w-full pt-3 mt-2 border-t border-border/60 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground truncate">
                    {client.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {client.category}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-primary-blue transition-all duration-200 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Load More Control */}
        {hasMore && (
          <div className="mt-10 text-center">
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                setVisibleCount((prev) => prev + LOAD_INCREMENT)
              }
              className="border-border hover:border-primary-blue hover:text-primary-blue font-semibold px-8 py-5"
            >
              Load More Clients ({filteredClients.length - visibleCount}{" "}
              remaining)
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
