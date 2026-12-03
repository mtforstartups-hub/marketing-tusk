import ServicesHero from "@/components/services/ServicesHero";
import BusinessAudienceStrip from "@/components/services/BusinessAudienceStrip";
import ServicesInteractiveShell from "@/components/services/ServicesInteractiveShell";
import IntegratedDeliveryModel from "@/components/services/IntegratedDeliveryModel";
import ExecutionMethodology from "@/components/services/ExecutionMethodology";
import ClientPortfolioGrid from "@/components/services/ClientPortfolioGrid";
import MarketingTuskDifferentiators from "@/components/services/MarketingTuskDifferentiators";
import ServicesConversionBanner from "@/components/services/ServicesConversionBanner";
import { GROWTH_ENGINES } from "@/lib/services-data";

const siteUrl = "https://www.marketingtusk.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: `${siteUrl}/services`,
    },
  ],
};

const allServices = GROWTH_ENGINES.flatMap((engine) =>
  engine.services.map((service) => ({
    engineLabel: engine.label,
    engineId: engine.id,
    ...service,
  })),
);

const servicesItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Marketing Tusk Integrated Growth Services",
  description:
    "Integrated design, branding, marketing, visibility, and technology enablement services by Marketing Tusk.",
  numberOfItems: allServices.length,
  itemListElement: allServices.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      serviceType: service.engineLabel,
      description: service.description,
      url: `${siteUrl}/services?category=${service.engineId}&service=${service.id}`,
      provider: {
        "@type": "Organization",
        name: "Marketing Tusk",
        url: siteUrl,
      },
    },
  })),
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-clip">
      {/* Structured Data for SEO, GEO, and AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesItemListSchema).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      {/* Section 01: Immersive Full-Width Hero */}
      <ServicesHero />

      {/* Section 02: Business Audience Credibility Strip */}
      <BusinessAudienceStrip />

      {/* Section 03 & 04: Interactive Solutions Navigator & Dynamic Service Category Explorer */}
      <ServicesInteractiveShell />

      {/* Crawlable Full Service Directory for Search Engines & Assistive Tech */}
      <section
        aria-label="Complete Marketing Tusk Services Index"
        className="sr-only"
      >
        <h2>Complete Marketing Tusk Capabilities</h2>
        {GROWTH_ENGINES.map((engine) => (
          <div key={engine.id}>
            <h3>{engine.label}</h3>
            <p>{engine.benefitStatement}</p>
            <p>{engine.description}</p>
            {engine.services.map((service) => (
              <article key={service.id}>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <ul>
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ))}
      </section>

      {/* Section 05: Integrated Delivery Model */}
      <IntegratedDeliveryModel />

      {/* Section 06: Our Execution Methodology */}
      <ExecutionMethodology />

      {/* Section 07: Our Solutions in Action */}
      <ClientPortfolioGrid />

      {/* Section 08: Why Marketing Tusk */}
      <MarketingTuskDifferentiators />

      {/* Section 09: Final Conversion Banner (Footer follows from RootLayout) */}
      <ServicesConversionBanner />
    </main>
  );
}
