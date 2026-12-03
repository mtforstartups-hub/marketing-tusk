import React from "react";

const stages = [
  {
    number: "01",
    title: "Diagnose",
    description:
      "Understand your business, audience, challenges and growth opportunities.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "Define the positioning, priorities, roadmap and approach required to achieve your objectives.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Create the brand assets, campaigns, digital experiences and systems needed for execution.",
  },
  {
    number: "04",
    title: "Operate",
    description:
      "Execute, measure, refine and optimise for sustained business growth.",
  },
];

export default function EngagementMethodology() {
  return (
    <section className="py-20 md:py-28 bg-muted/35 border-b border-border/60">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-14 md:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue mb-3">
            OUR APPROACH
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            From ambition to execution.
          </h2>
        </div>

        {/* Desktop: horizontal connected timeline | Mobile: vertical timeline */}
        <div className="relative">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-border"
          />
          {/* Mobile vertical connector */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-5 bottom-5 left-5 w-px bg-border"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 relative">
            {stages.map((stage) => (
              <li
                key={stage.number}
                className="relative pl-14 lg:pl-0 lg:pt-14"
              >
                {/* Numbered node */}
                <div className="absolute left-0 top-0 lg:top-0 lg:left-0 w-10 h-10 rounded-full bg-background border-2 border-primary-blue flex items-center justify-center shadow-sm">
                  <span className="text-xs font-mono font-bold text-primary-blue">
                    {stage.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">
                  {stage.number}. {stage.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
