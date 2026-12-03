import type React from "react";
import type { Metadata } from "next";

const pageTitle =
  "Integrated Marketing, Branding & Technology Services | Marketing Tusk";
const pageDescription =
  "Discover Marketing Tusk's integrated design, branding, marketing, lead generation, website development and automation solutions for ambitious businesses.";

export const metadata: Metadata = {
  title: "Integrated Marketing, Branding & Technology Services",
  description: pageDescription,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "https://www.marketingtusk.com/services",
    siteName: "Marketing Tusk",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: pageTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    site: "@marketingtusk",
    creator: "@marketingtusk",
    images: ["/images/og-image.jpg"],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
