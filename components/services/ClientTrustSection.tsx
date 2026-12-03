import React from "react";
import Partners from "@/components/homepage/Partners";

export default function ClientTrustSection() {
  return (
    <section className="pt-20 md:pt-24 bg-background">
      <div className="container mx-auto px-4 text-center mb-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-4">
          Trusted by ambitious businesses.
        </h2>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          We work with businesses across industries and stages of growth,
          bringing integrated expertise to each engagement.
        </p>
      </div>

      {/* Existing Partners logo strip */}
      <Partners />
    </section>
  );
}
