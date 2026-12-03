import Link from "next/link";
import {
  Rocket,
  Building2,
  Briefcase,
  TrendingUp,
  Landmark,
} from "lucide-react";
import { AUDIENCE_SEGMENTS, type AudienceSegment } from "@/lib/services-data";

const ICON_MAP: Record<AudienceSegment["iconName"], typeof Rocket> = {
  Rocket,
  Building2,
  Briefcase,
  TrendingUp,
  Landmark,
};

export default function BusinessAudienceStrip() {
  return (
    <section
      aria-label="Business audiences we serve"
      className="bg-slate-950 text-white border-y border-white/10"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-stretch">
          <div className="py-4 lg:py-6 lg:pr-8 lg:border-r border-white/10 flex items-center shrink-0">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#60a5fa]">
              BUILT FOR AMBITIOUS BUSINESSES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 flex-1 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {AUDIENCE_SEGMENTS.map((segment) => {
              const Icon = ICON_MAP[segment.iconName];
              const content = (
                <div className="group flex items-center gap-3 px-4 py-4 lg:py-6 h-full transition-colors duration-200 hover:bg-white/[0.04] motion-reduce:transition-none">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-[#60a5fa] transition-colors duration-200 group-hover:border-primary-blue/60 group-hover:bg-primary-blue/15 group-hover:text-white motion-reduce:transition-none">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-slate-200 leading-snug group-hover:text-white transition-colors duration-200 motion-reduce:transition-none">
                    {segment.label}
                  </span>
                </div>
              );

              if (segment.href) {
                return (
                  <Link
                    key={segment.id}
                    href={segment.href}
                    className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-blue"
                  >
                    {content}
                  </Link>
                );
              }

              return <div key={segment.id}>{content}</div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
