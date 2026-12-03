import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-[#070B14] text-white">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/services-hero.jpg"
          alt="Marketing Tusk strategists, designers, and technology leads collaborating in an architectural studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:object-right"
        />
        {/* Controlled multi-stop dark overlay for strong text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#060A13]/95 via-[#060A13]/80 to-[#060A13]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#060A13]/85 via-transparent to-[#060A13]/40"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 sm:py-24 lg:py-32">
        <div className="max-w-3xl animate-in fade-in-50 slide-in-from-bottom-4 duration-700 motion-reduce:animate-none">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#60a5fa] mb-5">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-primary-blue"
              aria-hidden="true"
            />
            YOUR INTEGRATED GROWTH PARTNER
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.1] mb-6">
            We build brands, generate demand and create systems for growth.
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed max-w-2xl mb-9">
            Marketing Tusk brings together strategy, design, marketing and
            technology to help ambitious businesses strengthen their market
            presence, unlock opportunities and scale with confidence.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <a href="#solutions-navigator" className="inline-flex">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-primary-blue hover:bg-primary-blue-dark text-white font-semibold px-7 py-6 text-base shadow-lg shadow-primary-blue/20 transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Explore Our Solutions
                <ArrowDown className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </a>

            <Link href="/contact" className="inline-flex">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white/30 bg-white/5 text-white hover:bg-white hover:text-slate-950 font-semibold px-7 py-6 text-base backdrop-blur-sm transition-all duration-200 motion-reduce:transition-none"
              >
                Let&apos;s Talk
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
