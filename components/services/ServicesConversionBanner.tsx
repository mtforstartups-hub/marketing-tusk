import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicesConversionBanner() {
  return (
    <section className="bg-gradient-primary text-white py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5 leading-tight">
            Ready to unlock your next stage of growth?
          </h2>

          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
            Tell us where you want to go. We&apos;ll help you build the
            strategy, capabilities and systems to get there.
          </p>

          <Link href="/contact" className="inline-flex">
            <Button
              size="lg"
              className="bg-white text-primary-blue hover:bg-slate-100 font-semibold text-base px-8 py-6 shadow-lg transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Let&apos;s Talk.
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
