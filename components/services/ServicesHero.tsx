import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ServicesHero() {
  return (
    <section className="py-16 md:py-24 lg:py-28 bg-gradient-primary-light border-b border-border/60 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue">
              WHAT WE DO
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.08] tracking-tight">
              Strategy. Creativity. Technology.{" "}
              <span className="text-primary-blue">Built for Growth.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              From building stronger brands to generating demand and developing
              scalable digital infrastructure, we bring strategy, creative
              execution and technology together to help ambitious businesses
              grow with clarity and confidence.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary-blue hover:bg-primary-blue-dark text-base px-7 py-6 font-semibold shadow-sm"
                >
                  Discuss Your Growth Goals
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="#service-catalogue">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base px-7 py-6 border-border bg-background/80 hover:bg-background font-semibold"
                >
                  Explore Our Services
                </Button>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Image Composition */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Subtle brand-coloured layered outline */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 translate-x-2 translate-y-2 rounded-2xl border border-primary-blue/25 bg-primary-blue/5 pointer-events-none"
              />

              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg aspect-[4/3]">
                <Image
                  src="/images/services-hero.jpg"
                  alt="Marketing Tusk strategists and designers collaborating on brand identity, analytics and digital growth execution"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent"
                />
              </div>

              {/* Floating label */}
              <div className="absolute -bottom-4 left-6 sm:left-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-background/95 backdrop-blur px-4 py-2 shadow-md">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-primary-blue"
                />
                <span className="text-xs font-semibold tracking-wide text-foreground">
                  Your Growth Partner
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
