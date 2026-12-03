import React from "react";
import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesPositioningStatement from "@/components/services/ServicesPositioningStatement";
import ServicesDifferentiators from "@/components/services/ServicesDifferentiators";
import ServicesCatalogue from "@/components/services/ServicesCatalogue";
import EngagementMethodology from "@/components/services/EngagementMethodology";
import ClientTrustSection from "@/components/services/ClientTrustSection";
import ServicesCTA from "@/components/ServicesCTA";
import { serviceCores, toServiceAnchor } from "@/lib/services-data";

const SITE_URL = "https://www.marketingtusk.com";

export const metadata: Metadata = {
  title: "Marketing, Branding & Technology Services | Marketing Tusk",
  description:
    "Explore Marketing Tusk's integrated branding, marketing, lead generation, website development and automation services designed to help ambitious businesses grow.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "Marketing, Branding & Technology Services | Marketing Tusk",
    description:
      "Explore Marketing Tusk's integrated branding, marketing, lead generation, website development and automation services designed to help ambitious businesses grow.",
    url: `${SITE_URL}/services`,
    siteName: "Marketing Tusk",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/services-hero.jpg`,
        width: 1200,
        height: 900,
        alt: "Marketing Tusk strategists and designers collaborating on brand identity and digital growth",
      },
    ],
  },
};

function buildServicesJsonLd() {
  const allServices = serviceCores.flatMap((core) =>
    core.services.map((service) => ({
      coreSlug: core.slug,
      coreTitle: core.title,
      service,
    })),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Marketing, Branding & Technology Services",
        serviceType:
          "Integrated Business Growth, Branding, Marketing & Technology",
        provider: {
          "@type": "Organization",
          name: "Marketing Tusk",
          url: SITE_URL,
        },
        url: `${SITE_URL}/services`,
        description:
          "Integrated strategic growth services across Design & Branding, Marketing & Visibility, and Tech & Enablement.",
      },
      {
        "@type": "ItemList",
        name: "Marketing Tusk Service Capabilities",
        numberOfItems: allServices.length,
        itemListElement: allServices.map(({ coreSlug, service }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            url: `${SITE_URL}/services/${coreSlug}#${toServiceAnchor(
              service.title,
            )}`,
          },
        })),
      },
    ],
  };
}

export default function ServicesPage() {
  const jsonLd = buildServicesJsonLd();

  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Services Hero */}
      <ServicesHero />

      {/* 2. Large Editorial Positioning Statement */}
      <ServicesPositioningStatement />

      {/* 3. Integrated Expertise & Differentiators */}
      <ServicesDifferentiators />

      {/* 4. Interactive Service Catalogue */}
      <ServicesCatalogue />

      {/* 5. Engagement Methodology */}
      <EngagementMethodology />

      {/* 6. Client Trust & Credibility */}
      <ClientTrustSection />

      {/* 7. Final Conversion CTA */}
      <ServicesCTA
        title="Let's build what's next."
        description="Whether you're launching a new venture, strengthening your brand, entering new markets or building scalable growth systems, let's find the right approach for your business."
        primaryButtonText="Let's Discuss Your Project"
        primaryButtonLink="/contact"
        secondaryButtonText="Connect With Our Team"
        secondaryButtonLink="/contact"
      />
    </main>
  );
}
