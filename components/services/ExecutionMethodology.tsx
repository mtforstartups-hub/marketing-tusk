import { METHODOLOGY_STAGES } from "@/lib/services-data";

export default function ExecutionMethodology() {
  return (
    <section className="bg-slate-900 text-white border-t border-white/10 py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#60a5fa] mb-3">
            HOW WE WORK
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            From understanding your business to delivering what matters.
          </h2>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Horizontal connecting line on desktop */}
          <div
            className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-gradient-to-r from-primary-blue/20 via-primary-blue/60 to-primary-blue/20"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {METHODOLOGY_STAGES.map((stage) => (
              <li
                key={stage.step}
                className="relative flex flex-col items-start lg:items-center lg:text-center"
              >
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-primary-blue/50 bg-slate-950 text-sm font-bold text-[#60a5fa] shadow-sm mb-5">
                  {stage.step}
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">
                  {stage.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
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
