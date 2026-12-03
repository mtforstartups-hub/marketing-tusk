import React from "react";
import {
  Layers,
  Sparkles,
  GitMerge,
  Users,
  BarChart3,
  TrendingUp,
} from "lucide-react";

const differentiators = [
  {
    number: "01",
    title: "End-to-End Execution",
    description:
      "From strategy to delivery, multiple capabilities under one roof.",
    icon: Layers,
  },
  {
    number: "02",
    title: "Strategic + Creative Fusion",
    description:
      "Commercial thinking combined with strong creative execution.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Integrated Capabilities",
    description:
      "Design, marketing and technology working together towards shared business objectives.",
    icon: GitMerge,
  },
  {
    number: "04",
    title: "Domain Experts Network",
    description:
      "Access specialist expertise across creative, marketing, technology and growth.",
    icon: Users,
  },
  {
    number: "05",
    title: "Data-Driven Decisions",
    description:
      "Strategies informed by insights, performance and measurable outcomes.",
    icon: BarChart3,
  },
  {
    number: "06",
    title: "Scalable Systems",
    description: "Solutions designed to evolve as your business grows.",
    icon: TrendingUp,
  },
];

export default function ServicesDifferentiators() {
  return (
    <section className="py-20 md:py-28 bg-slate-950 text-slate-50 border-b border-slate-800">
      <div className="container mx-auto px-4">
        {/* Two-column Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue">
              OUR DIFFERENCE
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-white">
              Broad capabilities. Focused on business outcomes.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              Marketing Tusk brings together strategy, design, marketing and
              technology to support the complete business growth lifecycle. From
              market entry and brand development to customer acquisition and
              operational enablement, our capabilities work together to deliver
              commercially meaningful outcomes.
            </p>
          </div>
        </div>

        {/* 3-column x 2-row Differentiator Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 hover:bg-slate-900 hover:border-primary-blue/50 transition-colors p-6 md:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-primary-blue/15 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary-blue" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-400">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
