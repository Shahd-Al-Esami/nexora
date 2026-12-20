export const COURSE_CATEGORIES = [
  { id: "All", label: "All Tracks" },
  { id: "Programming", label: "Programming" },
  { id: "Design", label: "Design" },
  { id: "Marketing", label: "Marketing" },
];

const FEATURED_PER_CATEGORY = 3; // عدد الدورات المميزة من كل فئة

export const CERTIFICATE_PROVIDERS = {
  Microsoft: {
    name: "Microsoft",
    short: "MS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  },
  "Google Cloud": {
    name: "Google Cloud",
    short: "GC",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/14/Google_Cloud_icon_%282026%29.svg",
  },
  AWS: {
    name: "AWS",
    short: "AW",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  },
  Meta: {
    name: "Meta",
    short: "MT",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png",
  },
  IBM: {
    name: "IBM",
    short: "IB",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
  Coursera: {
    name: "Coursera",
    short: "CR",
    logo: "https://images.ctfassets.net/00atxywtfxvd/2QeS5ysKMhZ3ZjiU2rGRJA/e15df94b265053ce8ded4f5e630241c8/cropped-android-chrome-512x512-1.png",
  },
};

const PROVIDERS_BY_CATEGORY = {
  Programming: ["Microsoft", "AWS", "Google Cloud", "IBM"],
  Design: ["Meta", "Coursera", "Google Cloud"],
  Marketing: ["Meta", "Google Cloud", "Coursera", "IBM"],
};

// تقييمات متنوعة ومخصصة لكل صنف (20 كورس لكل فئة)
const RATING_BY_CATEGORY = {
  Programming: [
    4.9, 4.7, 4.8, 4.5, 4.6, 5.0, 4.4, 4.8, 4.7, 4.9,
    4.3, 4.6, 4.8, 4.5, 4.9, 4.2, 4.7, 4.6, 4.8, 4.4,
  ],
  Design: [
    4.8, 4.9, 4.6, 4.7, 4.4, 4.9, 4.5, 5.0, 4.6, 4.8,
    4.7, 4.3, 4.9, 4.5, 4.6, 4.8, 4.2, 4.7, 4.4, 4.9,
  ],
  Marketing: [
    4.6, 4.8, 4.5, 4.9, 4.7, 4.3, 4.8, 4.6, 5.0, 4.4,
    4.7, 4.9, 4.5, 4.2, 4.8, 4.6, 4.3, 4.7, 4.9, 4.1,
  ],
};

const MODULE_BANK = {
  Programming: [
    "Foundations & Mental Models",
    "Architecture & Module Boundaries",
    "State, Data Flow & Async Pipelines",
    "API Contracts & Error Handling",
    "Performance Profiling & Optimization",
    "Security, Auth & Hardening",
    "Automated Testing & CI Checks",
    "Deployment & Observability",
    "Production Capstone Review",
  ],
  Design: [
    "Problem Framing & User Signals",
    "Information Architecture & Flows",
    "Design Tokens & Visual Hierarchy",
    "Component Variants & States",
    "Responsive RTL/LTR Adaptation",
    "Accessibility & WCAG Audits",
    "Motion Choreography & Prototyping",
    "Usability Testing & Iteration",
    "Handoff Specs & Case Study",
  ],
  Marketing: [
    "Market Positioning & ICP",
    "Full-Funnel Acquisition Mapping",
    "Channel Mechanics & Creative Hooks",
    "Landing Pages & CRO Experiments",
    "Lifecycle & Retention Loops",
    "Analytics, Cohorts & Attribution",
    "Budget Allocation & Unit Economics",
    "Scaling Playbooks & Governance",
    "Growth Audit Capstone",
  ],
};

const TRACK_TEMPLATES = {
  Programming: {
    thumbnails: [
      // "https://www.pinterest.com/pin/866450415826477209/",
      // "https://www.pinterest.com/pin/1045890713492230592/",
      // "https://www.pinterest.com/pin/991354936730701728/",
      // "https://www.pinterest.com/pin/1137651555932771636/",
      // "https://www.pinterest.com/pin/821625525816069226/",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80",
    ],
    topics: [
      "React & Frontend Architecture",
      "TypeScript Systems",
      "Node.js & REST APIs",
      "PostgreSQL & Query Tuning",
      "Docker & CI/CD Pipelines",
      "GraphQL Federation",
      "Next.js App Router",
      "Testing & QA Automation",
      "Redis Caching Patterns",
      "System Design Fundamentals",
      "Web Security & Auth",
      "Microservices Foundations",
      "React Native Mobile Apps",
      "Kubernetes Operations",
      "Compiler & AST Basics",
      "Edge Computing & Workers",
      "State Machines with XState",
      "Observability & Tracing",
      "Python Data Engineering",
      "Rust Systems Basics",
    ],
    outcomes: [
      "Architect modular and maintainable codebases",
      "Handle edge cases, errors, and async flows",
      "Profile and optimize runtime performance",
      "Ship production-ready engineering projects",
    ],
    instructors: [
      {
        name: "Tariq Al-Mansoor",
        role: "Senior Frontend Engineer",
        experience: "8 years of experience",
        experienceDetails:
          "8 years leading frontend architecture for B2B SaaS, fintech dashboards, and ed-tech platforms.\nPreviously worked as UI Platform Lead at PayOrbit and Frontend Engineer at CloudDesk.\nExperienced in migrating legacy codebases to React, TypeScript, and strict design-system contracts.",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        bio: "Tariq builds scalable React and TypeScript interfaces for SaaS and ed-tech teams, focusing on rendering performance, strict type safety, and clean component boundaries.",
      },
      {
        name: "Layla Hassan",
        role: "Staff Backend Architect",
        experience: "10 years of experience",
        experienceDetails:
          "10 years designing distributed APIs, event-driven queues, and high-availability PostgreSQL clusters.\nPreviously served as Principal Systems Engineer at LedgerGrid and Backend Lead at FinPulse.\nProven track record in zero-downtime schema migrations, caching strategies, and API security.",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        bio: "Layla designs high-throughput APIs, distributed queues, and resilient relational databases, mentoring engineers on zero-downtime migrations and fault tolerance.",
      },
      {
        name: "Omar Farooq",
        role: "Principal DevOps Engineer",
        experience: "9 years of experience",
        experienceDetails:
          "9 years automating multi-region cloud infrastructure, Kubernetes clusters, and CI/CD delivery pipelines.\nPreviously worked as Staff SRE at PacketScale and Infrastructure Architect at HarborCloud.\nSpecializes in FinOps cost reduction, OpenTelemetry tracing, and incident response automation.",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        bio: "Omar helps engineering teams automate deployments, harden container pipelines, and monitor cloud infrastructure with practical observability setups.",
      },
      {
        name: "Maya Khoury",
        role: "Lead Full-Stack Engineer",
        experience: "7 years of experience",
        experienceDetails:
          "7 years shipping end-to-end web and mobile applications across e-commerce, analytics, and developer tools.\nPreviously held roles as Senior Full-Stack Engineer at ShopForge and Tech Lead at BuildFlow.\nStrong background in automated E2E testing, monorepo tooling, and release reliability.",
        avatar:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        bio: "Maya specializes in end-to-end product delivery, automated testing, and developer tooling, turning complex specifications into reliable web and mobile releases.",
      },
    ],
  },
  Design: {
    thumbnails: [
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    ],
    topics: [
      "UI/UX Design Systems & Figma",
      "Design Tokens & Multi-Brand UI",
      "Mobile App UX & Prototyping",
      "Typography & Editorial Grids",
      "Accessibility & WCAG Audits",
      "Interaction & Micro-Animations",
      "User Research & Journey Mapping",
      "Information Architecture",
      "B2B Dashboard UX",
      "Brand Identity Systems",
      "Iconography & Vector Craft",
      "Responsive RTL/LTR Layouts",
      "Usability Testing in Practice",
      "Design Handoff & Dev Mode",
      "Motion Principles for Product",
      "E-Commerce Checkout UX",
      "SaaS Onboarding Flows",
      "Color Theory & Contrast",
      "Wireframing to High-Fidelity",
      "Portfolio & Case Study Design",
    ],
    outcomes: [
      "Build reusable component and token libraries",
      "Design accessible interfaces across viewports",
      "Validate flows with structured user testing",
      "Deliver clear specs for engineering handoff",
    ],
    instructors: [
      {
        name: "Nadia Haddad",
        role: "Principal Product Designer",
        experience: "9 years of experience",
        experienceDetails:
          "9 years crafting multi-brand design systems, design tokens, and high-converting SaaS workflows.\nPreviously served as Design Systems Lead at KlarityUI and Senior Product Designer at OrbitPay.\nExperienced in aligning Figma component libraries directly with React and Tailwind production code.",
        avatar:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
        bio: "Nadia leads multi-brand design systems and conversion-focused product experiences, bridging Figma token architecture with smooth frontend implementation.",
      },
      {
        name: "Salma Nassar",
        role: "UX Research Lead",
        experience: "7 years of experience",
        experienceDetails:
          "7 years leading mixed-methods UX research, usability labs, and journey mapping for enterprise apps.\nPreviously worked as Staff UX Researcher at MedSync and Research Consultant at CivicGrid.\nSkilled at turning task-completion metrics and interviews into actionable onboarding improvements.",
        avatar:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        bio: "Salma runs qualitative studies and usability labs for consumer and enterprise apps, translating user friction into clear product roadmaps.",
      },
      {
        name: "Karim Mansour",
        role: "Brand & Visual Director",
        experience: "11 years of experience",
        experienceDetails:
          "11 years directing brand identities, editorial typography systems, and global launch campaigns.\nPreviously worked as Creative Director at StudioMeridian and Senior Art Director at NordMedia.\nSpecializes in bilingual visual systems, art direction, and cohesive packaging guidelines.",
        avatar:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
        bio: "Karim crafts cohesive visual identities, typography systems, and launch campaigns with strong editorial hierarchy and cross-channel consistency.",
      },
      {
        name: "Hana Saleh",
        role: "Senior Interaction Designer",
        experience: "6 years of experience",
        experienceDetails:
          "6 years designing motion choreography, micro-interactions, and accessible interactive prototypes.\nPreviously held roles as Interaction Designer at MotionCraft and Product Designer at WaveApp.\nFocused on WCAG contrast compliance, keyboard navigation, and tactile state transitions.",
        avatar:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
        bio: "Hana focuses on micro-interactions, motion choreography, and accessible controls that make complex interfaces feel intuitive and responsive.",
      },
    ],
  },
  Marketing: {
    thumbnails: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80",
    ],
    topics: [
      "Performance & Growth Marketing",
      "Social Media Marketing",
      "Technical SEO & Search Intent",
      "Conversion Rate Optimization",
      "Paid Search & PPC Strategy",
      "Lifecycle & Email Automation",
      "Content Engines & Editorial SEO",
      "Product-Led Growth Funnels",
      "Analytics & Attribution Modeling",
      "Creator & Affiliate Partnerships",
      "B2B Demand Generation",
      "App Store Optimization (ASO)",
      "Pricing & Packaging Experiments",
      "Retention & Churn Reduction",
      "Media Buying & Creative Testing",
      "Local & Multilingual SEO",
      "Community-Led Acquisition",
      "Launch Playbooks for SaaS",
      "Marketing Ops & CRM Setup",
      "Executive Growth Reporting",
    ],
    outcomes: [
      "Map full-funnel acquisition and retention loops",
      "Run disciplined CRO and creative experiments",
      "Audit technical SEO and attribution data",
      "Scale ROI with repeatable growth playbooks",
    ],
    instructors: [
      {
        name: "Rami Darwish",
        role: "Growth & Analytics Strategist",
        experience: "7 years of experience",
        experienceDetails:
          "7 years scaling paid acquisition, conversion funnels, and multi-touch attribution for SaaS and marketplaces.\nPreviously worked as Head of Growth at MetricCart and Performance Lead at ScaleHub.\nExperienced in cohort analytics, incrementality testing, and CAC payback optimization.",
        avatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
        bio: "Rami helps digital products scale organic and paid acquisition with disciplined testing, funnel diagnostics, and multi-touch attribution models.",
      },
      {
        name: "Adam Kassem",
        role: "Social Media Strategist",
        experience: "6 years of experience",
        experienceDetails:
          "6 years building organic social engines, creator partnerships, and short-form video playbooks.\nPreviously served as Social Strategy Manager at PulseBrands and Content Lead at CreatorDesk.\nFocused on audience retention, native storytelling, and community-driven launch loops.",
        avatar:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        bio: "Adam manages social channels for growing brands and teaches creators how to build real communities through repeatable hooks and native formats.",
      },
      {
        name: "Dina Barakat",
        role: "Head of Lifecycle Marketing",
        experience: "8 years of experience",
        experienceDetails:
          "8 years architecting lifecycle email flows, activation onboarding, and CRM retention programs.\nPreviously worked as Lifecycle Marketing Lead at Retainly and CRM Strategist at FinNest.\nProven impact on trial-to-paid conversion, churn reduction, and LTV expansion.",
        avatar:
          "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80",
        bio: "Dina builds onboarding sequences, retention campaigns, and cohort-driven CRM flows that lift activation and long-term customer value.",
      },
      {
        name: "Ziad Othman",
        role: "Technical SEO Consultant",
        experience: "9 years of experience",
        experienceDetails:
          "9 years leading technical SEO audits, programmatic landing architectures, and international search growth.\nPreviously held roles as Principal SEO Strategist at SearchFoundry and Organic Lead at TradeAtlas.\nSpecializes in Core Web Vitals, schema markup, and crawl-budget governance at scale.",
        avatar:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
        bio: "Ziad advises marketplaces and SaaS platforms on crawl architecture, structured metadata, and sustainable organic growth across markets.",
      },
    ],
  },
};

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

function buildCourseCurriculum(topic, category, courseId, totalLessons) {
  const bank = MODULE_BANK[category] ?? MODULE_BANK.Programming;
  const moduleCount = 4 + ((courseId * 3 + category.length) % 4); // 4 إلى 7 محاور مختلفة
  const startOffset = (courseId * 2) % bank.length;

  const baseLessonsPerModule = Math.floor(totalLessons / moduleCount);
  let remainder = totalLessons % moduleCount;

  const modules = [];

  for (let m = 0; m < moduleCount; m += 1) {
    const bankTitle = bank[(startOffset + m) % bank.length];
    const moduleTitle =
      m === 0
        ? `${topic}: ${bankTitle}`
        : m === moduleCount - 1
          ? `${bankTitle} for ${topic}`
          : bankTitle;

    const lessonCount = Math.max(
      2,
      baseLessonsPerModule + (remainder > 0 ? 1 : 0)
    );
    if (remainder > 0) remainder -= 1;

    const lessons = Array.from({ length: lessonCount }, (_, lIdx) => {
      const duration = 9 + ((courseId * 7 + m * 5 + lIdx * 4) % 19);
      const summary =
        lIdx === 0
          ? `Core principles and setup for ${moduleTitle.toLowerCase()}.`
          : lIdx === lessonCount - 1
            ? `Verification checklist, edge cases, and practical wrap-up in ${topic}.`
            : `Hands-on walkthrough applying ${moduleTitle.toLowerCase()} inside a real workflow.`;

      return {
        id: `${courseId}-m${m + 1}-l${lIdx + 1}`,
        title: `${moduleTitle} — Part ${lIdx + 1}`,
        summary,
        duration: `${duration} min`,
      };
    });

    modules.push({
      id: `${courseId}-m${m + 1}`,
      title: moduleTitle,
      lessons,
    });
  }

  return modules;
}

function buildCourses() {
  const categories = ["Programming", "Design", "Marketing"];
  const list = [];

  for (let i = 0; i < 60; i += 1) {
    const id = i + 1;
    const category = categories[i % categories.length];
    const track = TRACK_TEMPLATES[category];
    const trackIndex = Math.floor(i / categories.length);
    const topic = track.topics[trackIndex % track.topics.length];
    const cohortTag =
      trackIndex >= track.topics.length
        ? ` — Cohort ${Math.floor(trackIndex / track.topics.length) + 1}`
        : "";
    const title = `${topic}${cohortTag}`;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const level = LEVELS[(i + trackIndex) % LEVELS.length];
    const durationWeeks = 3 + ((i * 2) % 7);
    const targetLessons = 14 + ((i * 7 + trackIndex * 3) % 23);
    const curriculum = buildCourseCurriculum(topic, category, id, targetLessons);
    const lessons = curriculum.reduce(
      (sum, mod) => sum + mod.lessons.length,
      0
    );
    const price = 39 + ((i * 11) % 121);

    const categoryRatings = RATING_BY_CATEGORY[category];
    const rating = categoryRatings[trackIndex % categoryRatings.length];

    const categoryProviders = PROVIDERS_BY_CATEGORY[category] ?? ["Coursera"];
    const providerName =
      categoryProviders[(i + trackIndex) % categoryProviders.length];
    const certificate = CERTIFICATE_PROVIDERS[providerName];

    const reviews = 320 + ((i * 137) % 2400);
    const students = 1800 + ((i * 940) % 16500);
    const instructor = track.instructors[i % track.instructors.length];
    const thumbnail = track.thumbnails[i % track.thumbnails.length];

    list.push({
      id,
      title,
      slug: `${slug}-${id}`,
      category,
      level,
      duration: `${durationWeeks} weeks`,
      lessons,
      price,
      rating,
      reviews,
      students,
      featured: trackIndex < FEATURED_PER_CATEGORY,
      thumbnail,
      certificate,
      shortDescription: `Practical ${category.toLowerCase()} training focused on ${topic.toLowerCase()} and real-world execution.`,
      description: `Master ${topic} through structured lessons, hands-on exercises, and production checklists tailored for ${level.toLowerCase()} learners inside Nexora.`,
      outcomes: track.outcomes,
      curriculum,
      instructor,
    });
  }

  return list;
}

export const COURSES = buildCourses();

export function getCourseById(id) {
  const numericId = Number(id);
  return (
    COURSES.find(
      (course) =>
        course.id === numericId ||
        String(course.id) === String(id) ||
        course.slug === id
    ) ?? null
  );
}