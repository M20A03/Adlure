export interface BrandConcept {
  id: string;
  number: string;
  title: string;
  sector: string;
  image: string;
  summary: string;
  transformation: {
    before: string;
    after: string;
  };
  deliverables: string[];
  metrics: { label: string; value: string }[];
  gradient: string;
}

export const POSITIONING_PILLARS = [
  {
    number: "01",
    title: "Local Business Growth",
    description:
      "Helping UK businesses modernise their brand presence, attract high-intent attention, and grow with premium digital strategy.",
    tag: "UK Native",
  },
  {
    number: "02",
    title: "UK Market Expertise",
    description:
      "Deep understanding of British consumer behaviour, luxury positioning, visual trends, and modern brand expectations.",
    tag: "Cultural Precision",
  },
  {
    number: "03",
    title: "International Expansion",
    description:
      "Helping ambitious international brands establish immediate authority, retail readiness, and visibility within the UK market.",
    tag: "Cross-Border Scale",
  },
];

export const WHY_ADLURE = [
  {
    title: "UK Market Entry",
    description: "Seamless penetration strategies engineered for ambitious global brands.",
  },
  {
    title: "Premium Brand Positioning",
    description: "Elevating brand perception through editorial and luxury aesthetics.",
  },
  {
    title: "Performance Marketing",
    description: "Data-driven acquisition campaigns built to maximize ROAS and scale.",
  },
  {
    title: "Real-World Brand Activation",
    description: "Immersive physical experiences, retail sampling, and London pop-ups.",
  },
  {
    title: "Social Media Growth",
    description: "Building devoted, high-retention communities across key visual platforms.",
  },
  {
    title: "Consumer Trust Building",
    description: "Establishing instant credibility and cultural resonance in a new market.",
  },
  {
    title: "International Expansion Strategy",
    description: "Tailored commercial roadmaps for sustainable cross-border growth.",
  },
  {
    title: "Product Launch Campaigns",
    description: "High-impact multi-channel releases that command immediate attention.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    word: "Strategy",
    accent: "Positioning & Market Entry",
    title: "Strategy & Positioning",
    subtitle: "Market Intelligence & Entry Architecture",
    image: "/images/hero-london.jpg",
    description:
      "We analyze the UK competitive landscape to define a clear, premium entry strategy that positions your brand above incumbents from day one.",
    outputs: ["UK Competitor Audit", "Audience Persona Mapping", "Pricing & Tier Architecture"],
  },
  {
    number: "02",
    word: "Identity",
    accent: "Luxury Aesthetics & Web",
    title: "Brand Identity & Presence",
    subtitle: "Luxury Aesthetics & Digital Flagship",
    image: "/images/concept-beauty.jpg",
    description:
      "Refining visual aesthetics, packaging, web experience, and tonality to resonate powerfully with discerning UK consumers.",
    outputs: ["Visual Identity System", "Motion-First Flagship Web", "Packaging & Brand Guidelines"],
  },
  {
    number: "03",
    word: "Activation",
    accent: "UK Retail & Cultural Drops",
    title: "UK Market Activation",
    subtitle: "Physical & Cultural Touchpoints",
    image: "/images/concept-hospitality.jpg",
    description:
      "Deploying high-impact physical and digital touchpoints — from curated PR drops and creator seeding to exclusive retail pop-ups.",
    outputs: ["London Pop-Up & Sampling", "PR & Creator Seeding", "Retail Buyer Pitch Decks"],
  },
  {
    number: "04",
    word: "Scale",
    accent: "Compounding Brand Equity",
    title: "Digital Growth & Scale",
    subtitle: "Compounding Revenue & Brand Equity",
    image: "/images/concept-fmcg.jpg",
    description:
      "Scaling brand equity through targeted performance campaigns, influencer partnerships, and compounding organic momentum.",
    outputs: ["Paid Social & Search Scale", "Conversion Rate Optimization", "Retention & Community Flywheel"],
  },
];

export const SERVICE_CLUSTERS = [
  {
    id: "brand-creative",
    eyebrow: "01 / Brand & Creative",
    title: "Identity, Web & Creative Direction",
    description:
      "Flagship brand worlds designed to command higher margins and instant UK consumer trust.",
    services: [
      "Branding & Identity",
      "Website Design",
      "Premium Brand Positioning",
      "Creative Direction",
    ],
    span: "md:col-span-2",
    featured: true,
  },
  {
    id: "growth-performance",
    eyebrow: "02 / Acquisition & Scale",
    title: "Performance & Local Growth",
    description:
      "Full-funnel paid media and local market dominance engineered for measurable ROI.",
    services: [
      "Performance Advertising",
      "Local Business Marketing",
      "Product Launch Campaigns",
    ],
    span: "md:col-span-1",
    featured: false,
  },
  {
    id: "content-social",
    eyebrow: "03 / Cultural Momentum",
    title: "Content, Social & Creators",
    description:
      "Cinematic production and creator ecosystems that turn attention into loyal demand.",
    services: [
      "Social Media Growth",
      "Content Production",
      "Influencer Campaigns",
    ],
    span: "md:col-span-1",
    featured: false,
  },
  {
    id: "expansion-activation",
    eyebrow: "04 / Market Entry",
    title: "UK Expansion & Ground Activations",
    description:
      "Bridging international ambition with real-world British retail and experiential presence.",
    services: [
      "International Market Entry",
      "Retail & Ground Activations",
    ],
    span: "md:col-span-2",
    featured: true,
  },
];

export const BRAND_CONCEPTS: BrandConcept[] = [
  {
    id: "indian-fmcg",
    number: "01",
    title: "Indian FMCG Brand Entering The UK",
    sector: "Cross-Border FMCG / Retail",
    image: "/images/concept-fmcg.jpg",
    summary:
      "Repositioning heritage consumer goods for premium British grocers, specialty retail, and modern UK households.",
    transformation: {
      before: "Export-style packaging with low shelf contrast & fragmented digital presence.",
      after: "Shelf-ready British luxury aesthetic, unified D2C flagship & retail sampling flywheel.",
    },
    deliverables: [
      "Premium packaging redesign",
      "UK-focused branding",
      "Retail sampling campaigns",
      "Influencer collaborations",
      "Social media launch strategy",
      "Supermarket positioning",
      "Authentic UK consumer engagement",
    ],
    metrics: [
      { label: "Target Channel", value: "UK Specialty & Grocer" },
      { label: "Launch Horizon", value: "90 Days" },
      { label: "Core Lever", value: "Packaging + Sampling" },
    ],
    gradient: "from-[#D4AF37]/20 via-[#191610] to-[#0B0B0E]",
  },
  {
    id: "luxury-restaurant",
    number: "02",
    title: "Luxury Restaurant Brand Positioning",
    sector: "Hospitality & Fine Dining",
    image: "/images/concept-hospitality.jpg",
    summary:
      "Elevating dining venues into sought-after cultural destinations through cinematic storytelling and local authority.",
    transformation: {
      before: "Inconsistent social feeds & reliance on third-party booking aggregators.",
      after: "Editorial visual identity, high-intent direct reservations & VIP creator evenings.",
    },
    deliverables: [
      "Luxury social media presence",
      "Cinematic content strategy",
      "Influencer events",
      "Premium visual identity",
      "Experiential branding",
      "Local market awareness campaigns",
    ],
    metrics: [
      { label: "Target Channel", value: "London & Tier-1 UK" },
      { label: "Launch Horizon", value: "45 Days" },
      { label: "Core Lever", value: "Cinema + VIP Events" },
    ],
    gradient: "from-[#E09F7D]/20 via-[#1A1311] to-[#0B0B0E]",
  },
  {
    id: "modern-beauty",
    number: "03",
    title: "Modern Beauty Brand Launch",
    sector: "Beauty, Skincare & Wellness",
    image: "/images/concept-beauty.jpg",
    summary:
      "Building high-trust, editorial beauty brands engineered for viral creator adoption and D2C conversion.",
    transformation: {
      before: "Generic skincare templates with weak differentiation in a crowded UK feed.",
      after: "Tactile luxury web flagship, clinical-meets-editorial trust & seeded creator drops.",
    },
    deliverables: [
      "Luxury website direction",
      "Influencer marketing",
      "Launch campaign concepts",
      "Luxury packaging visuals",
      "Trust-building strategy",
      "Content production direction",
    ],
    metrics: [
      { label: "Target Channel", value: "D2C + Boutique Retail" },
      { label: "Launch Horizon", value: "60 Days" },
      { label: "Core Lever", value: "Flagship Web + Creators" },
    ],
    gradient: "from-[#C5B4E3]/20 via-[#15131B] to-[#0B0B0E]",
  },
  {
    id: "startup-to-premium",
    number: "04",
    title: "Startup To Premium Brand",
    sector: "High-Growth Ventures",
    image: "/images/hero-london.jpg",
    summary:
      "Transforming early-stage startups into category-defining brands ready for enterprise buyers and international scale.",
    transformation: {
      before: "MVP identity and ad-hoc landing pages limiting pricing power.",
      after: "Cohesive digital identity, motion-led flagship site & scalable paid acquisition.",
    },
    deliverables: [
      "Branding transformation",
      "Digital identity",
      "Website redesign",
      "Premium advertising",
      "International positioning",
      "Scalable growth systems",
    ],
    metrics: [
      { label: "Target Channel", value: "UK & Global Digital" },
      { label: "Launch Horizon", value: "6 Weeks" },
      { label: "Core Lever", value: "Rebrand + Growth Engine" },
    ],
    gradient: "from-[#7FB3D5]/20 via-[#10161B] to-[#0B0B0E]",
  },
];

export const INDUSTRIES = [
  "Hospitality",
  "Restaurants & Cafes",
  "Beauty & Wellness",
  "Fashion",
  "Retail",
  "FMCG",
  "Startups",
  "Consumer Products",
  "Luxury Brands",
  "Lifestyle Businesses",
];

export const HELIX_INDUSTRY_PROJECTS = [
  { src: "/images/concept-hospitality.jpg", title: "Hospitality" },
  { src: "/images/concept-beauty.jpg", title: "Beauty & Wellness" },
  { src: "/images/industries/fashion.jpg", title: "Fashion" },
  { src: "/images/industries/retail.jpg", title: "Retail Flagships" },
  { src: "/images/concept-fmcg.jpg", title: "FMCG" },
  { src: "/images/industries/luxury.jpg", title: "Luxury Brands" },
  { src: "/images/industries/startups.jpg", title: "Startups" },
  { src: "/images/industries/consumer.jpg", title: "Consumer Products" },
  { src: "/images/industries/lifestyle.jpg", title: "Lifestyle" },
  { src: "/images/hero-london.jpg", title: "Restaurants & Cafes" },
  { src: "/images/industries/retail.jpg", title: "UK Market Entry" },
  { src: "/images/industries/luxury.jpg", title: "Global Expansion" },
];

export const ZOOM_PARALLAX_IMAGES = [
  { src: "/images/hero-london.jpg", alt: "London architectural luxury flagship" },
  { src: "/images/concept-fmcg.jpg", alt: "Heritage Indian-to-UK FMCG packaging" },
  { src: "/images/concept-hospitality.jpg", alt: "Mayfair luxury fine dining atmosphere" },
  { src: "/images/concept-beauty.jpg", alt: "Sculptural modern beauty campaign" },
  { src: "/images/industries/fashion.jpg", alt: "Luxury fashion editorial direction" },
  { src: "/images/industries/retail.jpg", alt: "Mayfair retail flagship interior" },
  { src: "/images/industries/luxury.jpg", alt: "Luxury crystal brand still life" },
];

export const FAQ_ITEMS = [
  {
    q: "How quickly can an international brand launch in the UK with Adlure?",
    a: "Most market-entry sprints take 6 to 12 weeks from initial positioning and packaging/web transformation to your first London creator seeding and retail or D2C launch.",
  },
  {
    q: "Do you work with local UK businesses as well as overseas brands?",
    a: "Yes. Half of our partners are ambitious UK-native hospitality, beauty, and consumer brands upgrading from outdated templates into luxury-grade market leaders.",
  },
  {
    q: "What makes Adlure different from a standard digital marketing agency?",
    a: "We combine luxury brand direction, motion-first flagship web engineering, and real-world UK ground activations (pop-ups, retail sampling, PR events) under one roof.",
  },
  {
    q: "Can we start with a website & brand overhaul before scaling paid ads?",
    a: "Absolutely. We recommend building a high-converting flagship identity and website first so every pound spent on Meta, Google, or creator campaigns converts at maximum efficiency.",
  },
];
