export type GrowthEngineId =
  | "design-branding"
  | "marketing-visibility"
  | "tech-enablement";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
}

export interface GrowthEngine {
  id: GrowthEngineId;
  number: string;
  label: string;
  supportingLabel: string;
  benefitStatement: string;
  description: string;
  services: ServiceItem[];
}

export interface AudienceSegment {
  id: string;
  label: string;
  iconName: "Rocket" | "Building2" | "Landmark" | "TrendingUp" | "Briefcase";
  href?: string;
}

export interface DeliveryPillar {
  id: GrowthEngineId;
  tag: string;
  headline: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface MethodologyStage {
  step: string;
  title: string;
  description: string;
}

export type PortfolioCategory =
  | "All"
  | "Startups & Emerging Ventures"
  | "Established Businesses & Enterprises"
  | "Capital Markets & Financial Services";

export interface ClientPortfolioItem {
  id: string;
  name: string;
  logo: string;
  category: Exclude<PortfolioCategory, "All">;
}

export interface DifferentiatorItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Layers"
    | "Compass"
    | "Workflow"
    | "Users"
    | "BarChart3"
    | "Cpu";
}

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: "startups-founders",
    label: "Startups & Founders",
    iconName: "Rocket",
  },
  {
    id: "smes",
    label: "Small & Medium Enterprises",
    iconName: "Building2",
  },
  {
    id: "established-enterprises",
    label: "Established Enterprises",
    iconName: "Briefcase",
  },
  {
    id: "ipo-listed",
    label: "IPO-Bound & Listed Companies",
    iconName: "TrendingUp",
  },
  {
    id: "investment-firms",
    label: "Investment Firms & Financial Institutions",
    iconName: "Landmark",
  },
];

export const GROWTH_ENGINES: GrowthEngine[] = [
  {
    id: "design-branding",
    number: "01",
    label: "Design & Branding",
    supportingLabel: "Build credibility.",
    benefitStatement:
      "Build a brand that stands out, earns trust and communicates your value.",
    description:
      "From defining your brand positioning to creating persuasive business communication, our design capabilities help organisations build a credible, consistent and commercially strong market presence.",
    services: [
      {
        id: "brand-strategy-identity",
        title: "Brand Strategy & Identity",
        description:
          "Establish a distinctive brand through strategic positioning, visual identity, logo systems, brand guidelines and rebranding.",
        deliverables: [
          "Brand positioning & messaging framework",
          "Logo system & visual identity",
          "Comprehensive brand guidelines",
          "Rebranding & identity refresh",
        ],
        ctaLabel: "Discuss Brand Strategy",
      },
      {
        id: "creative-graphic-design",
        title: "Creative & Graphic Design",
        description:
          "Develop compelling creative direction, campaign assets, social creatives and marketing communication materials across digital and physical touchpoints.",
        deliverables: [
          "Campaign creative direction & key visuals",
          "Social media & digital ad creatives",
          "Brand templates & design systems",
          "Print & physical touchpoint assets",
        ],
        ctaLabel: "Discuss Creative Design",
      },
      {
        id: "pitch-decks-presentations",
        title: "Pitch Decks & Presentations",
        description:
          "Communicate business propositions through persuasive storytelling, investor presentations, fundraising decks, corporate presentations and sales decks.",
        deliverables: [
          "Investor & fundraising pitch decks",
          "Corporate & board presentations",
          "Sales enablement & capability decks",
          "Narrative structuring & visual storytelling",
        ],
        ctaLabel: "Discuss Pitch Decks",
      },
      {
        id: "corporate-collateral",
        title: "Corporate Collateral",
        description:
          "Create professional company profiles, brochures, catalogues and sales communication materials that strengthen business credibility.",
        deliverables: [
          "Company profiles & capability brochures",
          "Product & service catalogues",
          "Sales & partner communication kits",
          "Event & exhibition print collateral",
        ],
        ctaLabel: "Discuss Corporate Collateral",
      },
      {
        id: "reports-information-design",
        title: "Reports & Information Design",
        description:
          "Transform complex business information into clear, professionally designed reports, publications, infographics and data visualisations.",
        deliverables: [
          "Annual, impact & research reports",
          "Whitepapers & editorial publications",
          "Custom infographics & data visualisations",
          "Executive summary & briefing layouts",
        ],
        ctaLabel: "Discuss Information Design",
      },
      {
        id: "video-multimedia",
        title: "Video & Multimedia",
        description:
          "Bring brand propositions, business stories and campaigns to life through video production, motion graphics and multimedia content.",
        deliverables: [
          "Brand & corporate story videos",
          "Motion graphics & explainer animations",
          "Campaign & product launch reels",
          "Multimedia social & presentation assets",
        ],
        ctaLabel: "Discuss Video & Multimedia",
      },
    ],
  },
  {
    id: "marketing-visibility",
    number: "02",
    label: "Marketing & Visibility",
    supportingLabel: "Generate demand.",
    benefitStatement: "Get discovered. Build authority. Generate opportunities.",
    description:
      "We combine strategic marketing, creative communication and data-informed execution to help businesses reach the right audiences, strengthen their visibility and develop sustainable demand.",
    services: [
      {
        id: "marketing-growth-strategy",
        title: "Marketing & Growth Strategy",
        description:
          "Build focused marketing strategies, go-to-market plans, campaign frameworks and growth roadmaps aligned with commercial objectives.",
        deliverables: [
          "Go-to-market (GTM) strategy & launch plans",
          "Channel & audience prioritisation",
          "Quarterly campaign frameworks",
          "Commercial growth roadmaps",
        ],
        ctaLabel: "Discuss Growth Strategy",
      },
      {
        id: "social-media-content",
        title: "Social Media & Content",
        description:
          "Develop a consistent brand presence through social media management, content strategy, content creation and audience engagement.",
        deliverables: [
          "Editorial & social content calendars",
          "Platform management & community engagement",
          "Multi-format content creation",
          "Performance tracking & content iteration",
        ],
        ctaLabel: "Discuss Social & Content",
      },
      {
        id: "personal-branding",
        title: "Personal Branding",
        description:
          "Help founders, executives and professionals establish authority through strategic positioning, LinkedIn branding and thought leadership.",
        deliverables: [
          "Executive & founder positioning strategy",
          "LinkedIn profile architecture & optimisation",
          "Thought leadership content & ghostwriting",
          "Audience & network growth workflows",
        ],
        ctaLabel: "Discuss Personal Branding",
      },
      {
        id: "lead-generation-outreach",
        title: "Lead Generation & Outreach",
        description:
          "Generate relevant business opportunities through targeted prospecting, B2B campaigns, LinkedIn outreach and email outreach.",
        deliverables: [
          "Ideal customer profile (ICP) & account mapping",
          "Structured B2B LinkedIn outreach",
          "Targeted cold & warm email sequences",
          "Outreach messaging & conversion tracking",
        ],
        ctaLabel: "Discuss Lead Generation",
      },
      {
        id: "performance-marketing",
        title: "Performance Marketing",
        description:
          "Reach relevant audiences through Google Ads, Meta Ads, LinkedIn Ads and other paid acquisition channels.",
        deliverables: [
          "Google Search & Display campaigns",
          "LinkedIn B2B & Meta paid acquisition",
          "Audience segmentation & creative testing",
          "Conversion tracking & campaign optimisation",
        ],
        ctaLabel: "Discuss Performance Marketing",
      },
      {
        id: "search-ai-visibility",
        title: "Search & AI Visibility",
        description:
          "Improve brand discoverability through SEO, AEO, GEO and strategies designed for AI-powered search and discovery.",
        deliverables: [
          "Technical & on-page SEO foundations",
          "Answer Engine Optimisation (AEO) structuring",
          "Generative Engine Optimisation (GEO) content",
          "Search intent & topic authority architecture",
        ],
        ctaLabel: "Discuss Search & AI Visibility",
      },
      {
        id: "email-whatsapp-marketing",
        title: "Email & WhatsApp Marketing",
        description:
          "Build direct communication campaigns that engage audiences, nurture prospects and support conversion.",
        deliverables: [
          "Lifecycle email & newsletter campaigns",
          "WhatsApp Business broadcast & engagement flows",
          "Lead nurturing & follow-up sequences",
          "Audience segmentation & engagement reporting",
        ],
        ctaLabel: "Discuss Email & WhatsApp",
      },
      {
        id: "pr-media",
        title: "PR & Media",
        description:
          "Strengthen brand reputation, public visibility and authority through press communication and media outreach.",
        deliverables: [
          "Press releases & media kit preparation",
          "Editorial & publication outreach",
          "Founder interviews & announcement support",
          "Reputation & public narrative alignment",
        ],
        ctaLabel: "Discuss PR & Media",
      },
      {
        id: "events-offline-visibility",
        title: "Events & Offline Visibility",
        description:
          "Extend brand presence beyond digital channels through events, outdoor advertising, DOOH and campaign activations.",
        deliverables: [
          "Event marketing & launch activations",
          "Outdoor (OOH) & digital out-of-home (DOOH) campaigns",
          "Conference & trade show brand presence",
          "Integrated offline-to-digital capture",
        ],
        ctaLabel: "Discuss Events & Offline",
      },
    ],
  },
  {
    id: "tech-enablement",
    number: "03",
    label: "Tech & Enablement",
    supportingLabel: "Scale intelligently.",
    benefitStatement:
      "Build the digital infrastructure that powers your next stage of growth.",
    description:
      "We help businesses create stronger digital experiences and connected operational systems that improve customer journeys, streamline workflows and support scalable execution.",
    services: [
      {
        id: "website-design-development",
        title: "Website Design & Development",
        description:
          "Create modern, responsive, conversion-focused websites, landing pages and digital brand experiences.",
        deliverables: [
          "Custom corporate & product websites",
          "High-converting campaign landing pages",
          "Responsive & performance-optimised builds",
          "CMS integration & SEO-ready architecture",
        ],
        ctaLabel: "Discuss Web Development",
      },
      {
        id: "ui-ux-design",
        title: "UI/UX Design",
        description:
          "Design intuitive, accessible and visually consistent digital interfaces that improve customer journeys and usability.",
        deliverables: [
          "User journey mapping & wireframing",
          "Web & product interface design systems",
          "Interactive prototypes & usability refinement",
          "Design-to-development handoff specs",
        ],
        ctaLabel: "Discuss UI/UX Design",
      },
      {
        id: "sales-workflow-automation",
        title: "Sales & Workflow Automation",
        description:
          "Streamline lead routing, follow-ups, sales processes and operational workflows through intelligent automation.",
        deliverables: [
          "Automated lead capture & CRM routing",
          "Sales pipeline & follow-up workflows",
          "Cross-tool operational integrations",
          "Internal notification & handoff automation",
        ],
        ctaLabel: "Discuss Sales Automation",
      },
      {
        id: "data-lead-intelligence",
        title: "Data & Lead Intelligence",
        description:
          "Develop structured databases, prospect research, enrichment systems and business intelligence capabilities.",
        deliverables: [
          "Structured prospect & market databases",
          "Data enrichment & verification pipelines",
          "Account & sector research intelligence",
          "Actionable reporting & pipeline visibility",
        ],
        ctaLabel: "Discuss Data Intelligence",
      },
      {
        id: "marketing-automation",
        title: "Marketing Automation",
        description:
          "Create connected marketing workflows for email, WhatsApp, lead nurturing and campaign execution.",
        deliverables: [
          "Multi-step email & WhatsApp nurturing flows",
          "Behaviour-triggered campaign automation",
          "Lead scoring & audience segmentation",
          "CRM & marketing stack synchronisation",
        ],
        ctaLabel: "Discuss Marketing Automation",
      },
      {
        id: "digital-accessibility",
        title: "Digital Accessibility",
        description:
          "Improve website and digital product accessibility through audits, inclusive design and accessibility implementation.",
        deliverables: [
          "Web & product accessibility audits",
          "Keyboard navigation & screen-reader readiness",
          "Contrast, semantic markup & ARIA remediation",
          "Inclusive UI component guidelines",
        ],
        ctaLabel: "Discuss Accessibility",
      },
    ],
  },
];

export const DELIVERY_PILLARS: DeliveryPillar[] = [
  {
    id: "design-branding",
    tag: "01 / DESIGN",
    headline: "Build the foundation.",
    description:
      "Create distinctive brands, compelling communication and consistent visual experiences that strengthen recognition and credibility.",
    highlights: [
      "Brand strategy",
      "Identity systems",
      "Creative communication",
      "Business storytelling",
    ],
  },
  {
    id: "marketing-visibility",
    tag: "02 / MARKETING",
    headline: "Activate the opportunity.",
    description:
      "Turn brand positioning into market visibility, audience engagement, demand generation and meaningful business opportunities.",
    highlights: [
      "Growth strategy",
      "Demand generation",
      "Content and visibility",
      "Outreach and acquisition",
    ],
    featured: true,
  },
  {
    id: "tech-enablement",
    tag: "03 / TECHNOLOGY",
    headline: "Engineer the scale.",
    description:
      "Build websites, digital experiences, data systems and automation that support efficient and sustainable business growth.",
    highlights: [
      "Website and digital experience",
      "Automation",
      "Data intelligence",
      "Digital infrastructure",
    ],
  },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: "01",
    title: "Diagnose",
    description:
      "Understand your business, audience, challenges and opportunities.",
  },
  {
    step: "02",
    title: "Strategise",
    description:
      "Define the positioning, objectives, priorities and execution roadmap.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Develop the creative assets, campaigns, digital infrastructure and systems.",
  },
  {
    step: "04",
    title: "Operate",
    description:
      "Execute, measure, refine and optimise for continued business growth.",
  },
];

export const CLIENT_PORTFOLIO: ClientPortfolioItem[] = [
  {
    id: "hem-securities",
    name: "Hem Securities",
    logo: encodeURI("/images/partners/Portfolio Logo - Hem Securities.png"),
    category: "Capital Markets & Financial Services",
  },
  {
    id: "decipher-investment",
    name: "Decipher Investment",
    logo: encodeURI(
      "/images/partners/Portfolio Logo - Decipher Investment.png",
    ),
    category: "Capital Markets & Financial Services",
  },
  {
    id: "aamukh-capital",
    name: "Aamukh Capital",
    logo: encodeURI("/images/partners/Portfolio Logo - Aamukh Capital.png"),
    category: "Capital Markets & Financial Services",
  },
  {
    id: "bajaj-vc",
    name: "Bajaj VC",
    logo: encodeURI("/images/partners/Portfolio Logo - Bajaj VC.png"),
    category: "Capital Markets & Financial Services",
  },
  {
    id: "venturizer",
    name: "Venturizer",
    logo: encodeURI("/images/partners/Portfolio Logo - Venturizer.png"),
    category: "Capital Markets & Financial Services",
  },
  {
    id: "rlogy",
    name: "Rlogy",
    logo: encodeURI("/images/partners/Portfolio Logo - Rlogy.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "evolvex",
    name: "Evolvex",
    logo: encodeURI("/images/partners/Portfolio Logo - Evolvex.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "ewego",
    name: "EweGo",
    logo: encodeURI("/images/partners/Portfolio Logo - EweGo.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "student-tenant",
    name: "StudentTenant",
    logo: encodeURI("/images/partners/Portfolio Logo - StudentTenant.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "green-guard-enviro",
    name: "Green Guard Enviro",
    logo: encodeURI("/images/partners/Portfolio Logo - Green Guard Enviro.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "all-terra",
    name: "All Terra",
    logo: encodeURI("/images/partners/Portfolio Logo - All Terra.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "ecoline",
    name: "Ecoline",
    logo: encodeURI("/images/partners/Portfolio Logo - Ecoline.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "innovartan",
    name: "Innovartan",
    logo: encodeURI("/images/partners/Portfolio Logo - Innovartan.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "append",
    name: "Append",
    logo: encodeURI("/images/partners/Portfolio Logo - Append.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "eagle-eye-view",
    name: "EagleEyeView",
    logo: encodeURI("/images/partners/Portfolio Logo - EagleEyeView.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "euva",
    name: "EUVA",
    logo: encodeURI("/images/partners/Portfolio Logo - EUVA.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "focusline",
    name: "Focusline",
    logo: encodeURI("/images/partners/Portfolio Logo - Focusline.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "foodelthy",
    name: "Foodelthy",
    logo: encodeURI("/images/partners/Portfolio Logo - Foodelthy.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "project-zenith",
    name: "Project Zenith",
    logo: encodeURI("/images/partners/Portfolio Logo - Project Zenith.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "rasta",
    name: "Rasta",
    logo: encodeURI("/images/partners/Portfolio Logo - Rasta.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "statsh",
    name: "Statsh",
    logo: encodeURI("/images/partners/Portfolio Logo - Statsh.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "ugees",
    name: "ugees",
    logo: encodeURI("/images/partners/Portfolio Logo - ugees.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "yugartha",
    name: "Yugartha",
    logo: encodeURI("/images/partners/Portfolio Logo - Yugartha.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "ameenji",
    name: "AmeenJi",
    logo: encodeURI("/images/partners/Portfolio Logo - AmeenJi.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "lotus",
    name: "Lotus",
    logo: encodeURI("/images/partners/Portfolio Logo - Lotus.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "tpl",
    name: "TPL",
    logo: encodeURI("/images/partners/Portfolio Logo - TPL.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "zelio",
    name: "Zelio",
    logo: encodeURI("/images/partners/Portfolio Logo - Zelio.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "classview",
    name: "ClassView",
    logo: encodeURI("/images/partners/Portfolio Logo - ClassView.png"),
    category: "Startups & Emerging Ventures",
  },
  {
    id: "anawil",
    name: "Anawil",
    logo: encodeURI("/images/partners/Portfolio Logo - Anawil.png"),
    category: "Established Businesses & Enterprises",
  },
  {
    id: "atm",
    name: "ATM",
    logo: encodeURI("/images/partners/Portfolio Logo - ATM.png"),
    category: "Established Businesses & Enterprises",
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    id: "end-to-end-execution",
    title: "End-to-End Execution",
    description:
      "From strategy to delivery, multiple capabilities under one roof.",
    iconName: "Layers",
  },
  {
    id: "strategic-creative-fusion",
    title: "Strategic + Creative Fusion",
    description:
      "Commercial thinking supported by strong creative execution.",
    iconName: "Compass",
  },
  {
    id: "integrated-capabilities",
    title: "Integrated Capabilities",
    description: "Design, marketing and technology working together.",
    iconName: "Workflow",
  },
  {
    id: "domain-experts-network",
    title: "Domain Experts Network",
    description:
      "Access to specialist expertise across key business growth disciplines.",
    iconName: "Users",
  },
  {
    id: "data-driven-decisions",
    title: "Data-Driven Decisions",
    description:
      "Strategies informed by insights, performance and measurable outcomes.",
    iconName: "BarChart3",
  },
  {
    id: "scalable-systems",
    title: "Scalable Systems",
    description: "Solutions designed to evolve with your business.",
    iconName: "Cpu",
  },
];
