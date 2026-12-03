import { Palette, Megaphone, Cpu, Check } from "lucide-react";
import { DELIVERY_PILLARS, type GrowthEngineId } from "@/lib/services-data";
import { cn } from "@/lib/utils";

const PILLAR_ICONS: Record<GrowthEngineId, typeof Palette> = {
  "design-branding": Palette,
  "marketing-visibility": Megaphone,
  "tech-enablement": Cpu,
};

export default function IntegratedDeliveryModel() {
  return (
    <section className="relative bg-slate-950 text-white py-20 sm:py-24 lg:py-28 overflow-hidden">
      {/* Subtle radial glow for depth */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[380px] w-[760px] rounded-full bg-primary-blue/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#60a5fa] mb-3">
            OUR DELIVERY MODEL
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-tight mb-5">
            One integrated team. End-to-end growth solutions.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Growth rarely comes from a single channel, campaign or creative
            asset. Our design, marketing and technology capabilities work
            together to support your business throughout its growth journey.
          </p>
        </div>

        {/* Three connected / slightly overlapping editorial cards */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 items-stretch">
          {DELIVERY_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const isFeatured = Boolean(pillar.featured);

            return (
              <div
                key={pillar.id}
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl p-8 sm:p-9 transition-all duration-300 motion-reduce:transition-none",
                  isFeatured
                    ? "bg-white text-slate-900 shadow-2xl shadow-black/40 lg:-my-5 lg:z-20 border border-white"
                    : "bg-slate-900/90 text-white border border-white/10 lg:z-10 hover:border-primary-blue/40",
                )}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={cn(
                        "text-xs font-semibold uppercase tracking-[0.18em]",
                        isFeatured ? "text-primary-blue" : "text-[#60a5fa]",
                      )}
                    >
                      {pillar.tag}
                    </span>
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl border",
                        isFeatured
                          ? "border-primary-blue/20 bg-primary-blue/10 text-primary-blue"
                          : "border-white/15 bg-white/5 text-[#60a5fa]",
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3
                    className={cn(
                      "text-2xl font-bold tracking-tight mb-3",
                      isFeatured ? "text-slate-950" : "text-white",
                    )}
                  >
                    {pillar.headline}
                  </h3>

                  <p
                    className={cn(
                      "text-sm sm:text-base leading-relaxed mb-7",
                      isFeatured ? "text-slate-600" : "text-slate-300",
                    )}
                  >
                    {pillar.description}
                  </p>
                </div>

                <ul
                  className={cn(
                    "space-y-2.5 pt-6 border-t",
                    isFeatured ? "border-slate-200" : "border-white/10",
                  )}
                >
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className={cn(
                        "flex items-center gap-2.5 text-sm font-medium",
                        isFeatured ? "text-slate-800" : "text-slate-200",
                      )}
                    >
                      <Check
                        className="h-4 w-4 text-primary-blue shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
