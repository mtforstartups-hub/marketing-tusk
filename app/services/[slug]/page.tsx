import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import ServicesCTA from "@/components/ServicesCTA";
import {
  serviceCores,
  getCoreBySlug,
  toServiceAnchor,
} from "@/lib/services-data";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

const SITE_URL = "https://www.marketingtusk.com";

const executionSteps = [
  {
    number: "01",
    title: "Diagnose",
    description:
      "Assess current positioning, performance gaps and commercial priorities.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "Define the roadmap, channel mix and deliverables aligned to your goals.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Deliver the creative, campaigns, assets and systems with specialist precision.",
  },
  {
    number: "04",
    title: "Operate",
    description:
      "Measure outcomes, refine execution and scale what drives results.",
  },
];

export function generateStaticParams() {
  const params: { slug: string }[] = [];
  serviceCores.forEach((core) => {
    params.push({ slug: core.slug });
    core.aliases.forEach((alias) => {
      params.push({ slug: alias });
    });
  });
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const core = getCoreBySlug(slug);

  if (!core) {
    return {
      title: "Services | Marketing Tusk",
    };
  }

  return {
    title: `${core.title} Services | Marketing Tusk`,
    description: core.description,
    alternates: {
      canonical: `${SITE_URL}/services/${core.slug}`,
    },
    openGraph: {
      title: `${core.title} Services | Marketing Tusk`,
      description: core.description,
      url: `${SITE_URL}/services/${core.slug}`,
      siteName: "Marketing Tusk",
      type: "website",
    },
  };
}

export default async function CoreServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentCore = getCoreBySlug(slug);

  if (!currentCore) {
    notFound();
  }

  const CoreIcon = currentCore.icon;
  const otherCores = serviceCores.filter(
    (core) => core.slug !== currentCore.slug
  );

  return (
    <main className="min-h-screen bg-background">
      {/* 1. Editorial Subpage Hero */}
      <section className="py-16 md:py-24 bg-gradient-primary-light border-b border-border/60">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Link
              href="/services"
              className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary-blue transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              <span>Back to All Services</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-primary-blue">
                <span>
                  {currentCore.number} / {currentCore.badge}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentCore.services.length} Capabilities</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-[1.08] tracking-tight">
                {currentCore.titlePrefix}{" "}
                <span className="text-primary-blue">
                  {currentCore.titleHighlight}
                </span>
              </h1>

              <p className="text-lg md:text-xl font-medium text-foreground/90 max-w-3xl leading-relaxed">
                {currentCore.tagline}
              </p>

              <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
                {currentCore.description}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    currentCore.title
                  )}`}
                >
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-primary-blue hover:bg-primary-blue-dark text-base px-7 py-6 font-semibold shadow-sm"
                  >
                    Discuss {currentCore.title}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <a href="#capabilities">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto text-base px-7 py-6 border-border bg-background/80 hover:bg-background font-semibold"
                  >
                    Explore Capabilities
                  </Button>
                </a>
              </div>
            </div>

            {/* Subtle Engine Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-border bg-card/90 backdrop-blur p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-blue-light flex items-center justify-center flex-shrink-0">
                    <CoreIcon className="h-5 w-5 text-primary-blue" />
                  </div>
                  <div>
                    <p className="text-xs font-mono font-semibold text-primary-blue">
                      Growth Engine {currentCore.number}
                    </p>
                    <p className="text-base font-bold text-foreground">
                      {currentCore.title}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Integrated specialist delivery across{" "}
                  {currentCore.services.length} focused disciplines—built to
                  connect with your broader brand, visibility and growth
                  systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Capabilities & Deliverables (No per-service CTAs) */}
      <section id="capabilities" className="py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Left Rail */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue mb-4">
                  In This Engine
                </p>
                <nav
                  aria-label={`${currentCore.title} capabilities`}
                  className="border-t border-border"
                >
                  {currentCore.services.map((service, idx) => (
                    <a
                      key={service.title}
                      href={`#${toServiceAnchor(service.title)}`}
                      className="flex items-center justify-between py-3 border-b border-border text-sm font-medium text-foreground/85 hover:text-primary-blue hover:border-primary-blue transition-colors"
                    >
                      <span className="truncate pr-3">
                        <span className="font-mono text-xs text-muted-foreground mr-2.5">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {service.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/50 flex-shrink-0" />
                    </a>
                  ))}
                </nav>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">
                  Other Growth Engines
                </p>
                <div className="space-y-3">
                  {otherCores.map((core) => {
                    const OtherIcon = core.icon;
                    return (
                      <Link
                        key={core.slug}
                        href={`/services/${core.slug}`}
                        className="group flex items-start gap-3.5 p-4 rounded-xl border border-border bg-card hover:border-primary-blue/60 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-primary-blue-light flex items-center justify-center flex-shrink-0 mt-0.5">
                          <OtherIcon className="h-4 w-4 text-primary-blue" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs font-mono font-bold text-primary-blue block">
                            {core.number} · {core.services.length} Services
                          </span>
                          <span className="block font-bold text-foreground group-hover:text-primary-blue transition-colors mt-0.5">
                            {core.title}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Column: Clean Editorial Capability Blocks */}
            <div className="lg:col-span-8 divide-y divide-border border-t border-b border-border">
              {currentCore.services.map((service, idx) => {
                const ServiceIcon = service.icon;
                const anchor = toServiceAnchor(service.title);

                return (
                  <article
                    key={service.title}
                    id={anchor}
                    className="scroll-mt-24 py-10 first:pt-8 last:pb-8"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-primary-blue-light flex items-center justify-center flex-shrink-0 mt-0.5">
                        <ServiceIcon className="h-5 w-5 text-primary-blue" />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-bold text-primary-blue block mb-1">
                          {currentCore.number}.
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-base text-muted-foreground leading-relaxed mb-6 max-w-2xl">
                      {service.description}
                    </p>

                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                      Key Deliverables
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <CheckCircle2 className="h-4 w-4 text-primary-blue flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Contrasting Execution Strip (Matches ServicesDifferentiators dark band) */}
      <section className="py-16 md:py-24 bg-slate-950 text-slate-50 border-t border-b border-slate-800">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue mb-3">
              OUR APPROACH
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              How we deliver {currentCore.title}.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {executionSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <span className="text-xs font-mono font-bold text-primary-blue block mb-3">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bottom Conversion CTA */}
      <ServicesCTA
        title="Let's build what's next."
        description={`Ready to strengthen your ${currentCore.title.toLowerCase()}? Tell us about your goals and we'll shape the right approach for your business.`}
        primaryButtonText={`Discuss ${currentCore.title}`}
        primaryButtonLink={`/contact?service=${encodeURIComponent(
          currentCore.title
        )}`}
        secondaryButtonText="Explore All Services"
        secondaryButtonLink="/services"
      />
    </main>
  );
}
