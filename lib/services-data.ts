import React from "react";
import {
  Compass,
  Palette,
  PresentationIcon as PresentationChart,
  BookOpen,
  BarChart3,
  Video,
  TrendingUp,
  Share2,
  UserCheck,
  Target,
  Zap,
  Search,
  Mail,
  Newspaper,
  MapPin,
  Globe,
  Layout,
  Workflow,
  Database,
  Cpu,
  Eye,
  Wallpaper,
  Megaphone,
} from "lucide-react";

export interface SubService {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  ctaLabel: string;
}

export interface ServiceCore {
  number: string;
  slug: string;
  aliases: string[];
  badge: string;
  title: string;
  titlePrefix: string;
  titleHighlight: string;
  tagline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  services: SubService[];
}

export const serviceCores: ServiceCore[] = [
  {
    number: "01",
    slug: "design-and-branding",
    aliases: ["design", "design-branding"],
    badge: "Core 01",
    title: "Design & Branding",
    titlePrefix: "Design &",
    titleHighlight: "Branding",
    tagline:
      "Build brands and communication that are credible, consistent and commercially strong.",
    description:
      "We help businesses establish distinctive identities, communicate their value clearly and create design systems that support every stage of their growth journey.",
    icon: Wallpaper,
    services: [
      {
        title: "Brand Strategy & Identity",
        description:
          "Build a distinctive brand with clear positioning, a recognisable visual identity and a consistent communication system.",
        icon: Compass,
        ctaLabel: "Discuss Brand Strategy",
        features: [
          "Brand positioning and strategy",
          "Logo and visual identity systems",
          "Brand guidelines",
          "Rebranding",
          "Brand architecture",
        ],
      },
      {
        title: "Creative & Graphic Design",
        description:
          "Create compelling visual communication that strengthens brand recognition and supports marketing and business objectives.",
        icon: Palette,
        ctaLabel: "Discuss Creative Design",
        features: [
          "Creative direction",
          "Campaign assets",
          "Social media creatives",
          "Marketing communication design",
          "Digital and print graphics",
        ],
      },
      {
        title: "Pitch Decks & Presentations",
        description:
          "Turn complex business ideas into persuasive presentations supported by strategic storytelling and professional design.",
        icon: PresentationChart,
        ctaLabel: "Discuss Pitch Decks",
        features: [
          "Investor pitch decks",
          "Corporate presentations",
          "Sales presentations",
          "Fundraising decks",
          "Presentation design systems",
        ],
      },
      {
        title: "Corporate Collateral",
        description:
          "Develop professional business communication materials that build credibility and communicate value effectively.",
        icon: BookOpen,
        ctaLabel: "Discuss Corporate Collateral",
        features: [
          "Company profiles",
          "Corporate brochures",
          "Product catalogues",
          "Sales collateral",
          "Business communication materials",
        ],
      },
      {
        title: "Reports & Information Design",
        description:
          "Transform complex information, research and business data into accessible, visually compelling communication.",
        icon: BarChart3,
        ctaLabel: "Discuss Information Design",
        features: [
          "Corporate and business reports",
          "Publications",
          "Infographics",
          "Data visualisation",
          "Information design",
        ],
      },
      {
        title: "Video & Multimedia",
        description:
          "Bring brand stories, business propositions and marketing campaigns to life through engaging visual content.",
        icon: Video,
        ctaLabel: "Discuss Video & Multimedia",
        features: [
          "Brand videos",
          "Campaign videos",
          "Motion graphics",
          "Multimedia assets",
          "Visual storytelling",
        ],
      },
    ],
  },
  {
    number: "02",
    slug: "marketing-and-visibility",
    aliases: ["marketing", "marketing-visibility"],
    badge: "Core 02",
    title: "Marketing & Visibility",
    titlePrefix: "Marketing &",
    titleHighlight: "Visibility",
    tagline:
      "Build awareness, authority, reach and demand across the channels that matter.",
    description:
      "We combine strategic marketing, creative communication and data-informed execution to help businesses improve discoverability, engage the right audiences and generate qualified opportunities.",
    icon: Megaphone,
    services: [
      {
        title: "Marketing & Growth Strategy",
        description:
          "Develop a focused roadmap connecting business objectives with market opportunities, positioning, acquisition channels and execution priorities.",
        icon: TrendingUp,
        ctaLabel: "Discuss Growth Strategy",
        features: [
          "Marketing strategy",
          "Go-to-market planning",
          "Growth roadmaps",
          "Campaign strategy",
          "Channel planning",
        ],
      },
      {
        title: "Social Media & Content",
        description:
          "Build a consistent, credible and engaging brand presence through strategic content and social media management.",
        icon: Share2,
        ctaLabel: "Explore Social & Content",
        features: [
          "Social media strategy",
          "Content planning and creation",
          "Profile management",
          "Editorial calendars",
          "Audience engagement",
        ],
      },
      {
        title: "Personal Branding",
        description:
          "Establish founders, executives and business leaders as credible voices within their industries.",
        icon: UserCheck,
        ctaLabel: "Discuss Personal Branding",
        features: [
          "Founder positioning",
          "Leadership communication",
          "LinkedIn personal branding",
          "Thought leadership content",
          "Professional profile optimisation",
        ],
      },
      {
        title: "Lead Generation & Outreach",
        description:
          "Reach relevant decision-makers and build targeted prospecting systems that create meaningful business opportunities.",
        icon: Target,
        ctaLabel: "Explore Lead Generation",
        features: [
          "B2B prospecting",
          "Lead database development",
          "LinkedIn outreach",
          "Email outreach",
          "Lead generation campaigns",
        ],
      },
      {
        title: "Performance Marketing",
        description:
          "Develop and optimise paid acquisition campaigns focused on reaching relevant audiences and improving marketing efficiency.",
        icon: Zap,
        ctaLabel: "Discuss Performance Marketing",
        features: [
          "Google Ads",
          "Meta Ads",
          "LinkedIn Ads",
          "Paid acquisition campaigns",
          "Campaign measurement and optimisation",
        ],
      },
      {
        title: "Search & AI Visibility",
        description:
          "Help businesses become discoverable across traditional search engines, answer engines and emerging AI-powered discovery platforms.",
        icon: Search,
        ctaLabel: "Explore Search & AI Visibility",
        features: [
          "Search Engine Optimisation (SEO)",
          "Answer Engine Optimisation (AEO)",
          "Generative Engine Optimisation (GEO)",
          "AI discoverability",
          "Content and search visibility strategy",
        ],
      },
      {
        title: "Email & WhatsApp Marketing",
        description:
          "Build direct communication campaigns that nurture prospects, engage existing customers and support conversion.",
        icon: Mail,
        ctaLabel: "Discuss Email & WhatsApp",
        features: [
          "Email campaigns",
          "WhatsApp campaigns",
          "Lead nurturing",
          "Automated follow-ups",
          "Conversion communication",
        ],
      },
      {
        title: "PR & Media",
        description:
          "Strengthen business credibility, public visibility and brand authority through strategic media communication.",
        icon: Newspaper,
        ctaLabel: "Discuss PR & Media",
        features: [
          "Press communication",
          "Media outreach",
          "Reputation management",
          "Authority building",
          "Public relations strategy",
        ],
      },
      {
        title: "Events & Offline Visibility",
        description:
          "Extend brand presence beyond digital channels through physical experiences, events and offline marketing opportunities.",
        icon: MapPin,
        ctaLabel: "Discuss Events & OOH",
        features: [
          "Event marketing",
          "Outdoor advertising (OOH)",
          "Digital outdoor advertising (DOOH)",
          "Brand activations",
          "Offline campaigns",
        ],
      },
    ],
  },
  {
    number: "03",
    slug: "tech-and-enablement",
    aliases: ["tech", "tech-enablement"],
    badge: "Core 03",
    title: "Tech & Enablement",
    titlePrefix: "Tech &",
    titleHighlight: "Enablement",
    tagline:
      "Build the digital infrastructure, systems and automation required to operate efficiently and scale.",
    description:
      "We help businesses create stronger digital experiences and operational systems that connect marketing, sales, technology and customer journeys.",
    icon: Cpu,
    services: [
      {
        title: "Website Design & Development",
        description:
          "Build modern, responsive and conversion-focused websites that communicate your brand and support measurable business objectives.",
        icon: Globe,
        ctaLabel: "Discuss Website Development",
        features: [
          "Corporate websites",
          "Business websites",
          "Landing pages",
          "Website redesign",
          "Responsive web development",
          "Conversion-focused experiences",
        ],
      },
      {
        title: "UI/UX Design",
        description:
          "Create intuitive, accessible and visually consistent digital experiences that improve usability and customer engagement.",
        icon: Layout,
        ctaLabel: "Discuss UI/UX Design",
        features: [
          "User interface design",
          "User experience design",
          "Customer journey mapping",
          "Wireframing and prototyping",
          "Digital design systems",
        ],
      },
      {
        title: "Sales & Workflow Automation",
        description:
          "Streamline business processes and reduce repetitive manual work through connected sales and operational workflows.",
        icon: Workflow,
        ctaLabel: "Explore Workflow Automation",
        features: [
          "Lead routing",
          "Sales workflows",
          "CRM workflow automation",
          "Follow-up systems",
          "Operational process automation",
        ],
      },
      {
        title: "Data & Lead Intelligence",
        description:
          "Build structured business intelligence and prospect data systems that support smarter marketing and sales decisions.",
        icon: Database,
        ctaLabel: "Discuss Lead Intelligence",
        features: [
          "Database development",
          "Data enrichment",
          "Prospect research",
          "Lead intelligence",
          "Business intelligence",
        ],
      },
      {
        title: "Marketing Automation",
        description:
          "Create connected marketing workflows that improve campaign efficiency and enable consistent customer communication.",
        icon: Cpu,
        ctaLabel: "Talk to Us About Marketing Automation",
        features: [
          "Email automation",
          "WhatsApp automation",
          "Lead nurturing workflows",
          "Campaign automation",
          "Customer communication journeys",
        ],
      },
      {
        title: "Digital Accessibility",
        description:
          "Improve the accessibility and usability of digital experiences for people with diverse needs and abilities.",
        icon: Eye,
        ctaLabel: "Discuss Digital Accessibility",
        features: [
          "Digital accessibility audits",
          "Accessibility improvements",
          "Accessible interface design",
          "Website accessibility implementation",
          "Inclusive digital experiences",
        ],
      },
    ],
  },
];

export function getCoreBySlug(slug: string): ServiceCore | undefined {
  const normalized = slug.toLowerCase().trim();
  return serviceCores.find(
    (core) =>
      core.slug.toLowerCase() === normalized ||
      core.aliases.some((alias) => alias.toLowerCase() === normalized)
  );
}

export function toServiceAnchor(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
