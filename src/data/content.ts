import { Bot, Clapperboard, Globe, TrendingUp } from "lucide-react";

export const identity = {
  name: "Hesham Jamil",
  alias: "Hesham Jamil FranchiseWala",
  role: "AI Automation Engineer & Full-Stack Developer",
  founderOf: "Franchiseee.com",
  hostOf: "Franchise Insights",
  location: "Islamabad, Pakistan",
  locationShort: "Islamabad",
  email: "heshamjamil374@gmail.com",
  phone: "03709028393",
};

export const links = {
  email: "mailto:heshamjamil374@gmail.com",
  calendly: "https://calendly.com/heshamjamil374/30min",
  linkedin: "https://www.linkedin.com/in/hesham-jamil-franchisewala-a31630345/",
  youtube: "https://youtube.com/@heshamjamil-d3t",
  facebook: "https://www.facebook.com/share/1Ny7yf8KSX/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/heshamjamilfranchisewala/",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Insights", href: "#insights" },
  { label: "Skills", href: "#skills" },
  { label: "Connect", href: "#connect" },
  { label: "Contact", href: "#contact" },
];

export const typewriterRoles = [
  "Business Growth Systems",
  "AI Automation Engineer",
  "AI Agents & Chatbots",
  "AI Video & Editing",
  "Full-Stack Developer",
  "Host of Franchise Insights",
];

export const stats = [
  {
    label: "Countries",
    value: "20+",
    detail: "International reach and network",
  },
  {
    label: "Real Products & Systems",
    value: "7+",
    detail: "Live builds and active products",
  },
  {
    label: "Global Franchise Interviews",
    value: "14+",
    detail: "Franchise Insights conversations",
  },
  {
    label: "Core Practice",
    value: "Growth · AI · Video",
    detail: "Systems that help businesses grow",
  },
];

export const aboutIntro =
  "I'm Hesham Jamil, an AI Automation Engineer and Full-Stack Developer based in Islamabad, Pakistan, working with businesses globally. I build end-to-end growth and operations systems — automations, AI agents, websites, and video — that capture leads, save time, and help companies grow. I'm also the founder of Franchiseee.com and the host of Franchise Insights.";

export const aboutPillars = [
  {
    title: "Business-First Automation",
    text: "Lead capture, follow-up, and operations systems that save teams time and keep revenue moving.",
  },
  {
    title: "Founder & Host of Franchise Insights",
    text: "Conversations with franchise founders, executives, and operators from around the world.",
  },
  {
    title: "Global Collaborations",
    text: "Work, interviews, and partnerships spanning 20+ countries.",
  },
  {
    title: "Based in Islamabad, Pakistan",
    text: "Working globally with founders and companies that want practical systems, not prototypes.",
  },
];

export const services = [
  {
    icon: TrendingUp,
    title: "Business Growth & Workflow Automation",
    outcome: "Capture more leads, recover missed opportunities, and take repetitive work off the team.",
    description:
      "End-to-end systems that connect your tools, automate follow-up, and keep operations moving so the business can grow without adding busywork.",
    items: ["Lead Capture", "Follow-up Automation", "CRM Workflows", "Operations Systems"],
  },
  {
    icon: Bot,
    title: "AI Agents & Chatbots",
    outcome: "Answer faster, qualify leads, and keep conversations moving around the clock.",
    description:
      "AI agents and chatbots that handle real business tasks — from customer questions and bookings to research, email, and multi-step workflows.",
    items: ["AI Agents", "Chatbots", "Lead Qualification", "WhatsApp & Voice"],
  },
  {
    icon: Globe,
    title: "High-Converting Websites & SaaS MVPs",
    outcome: "A premium digital presence that turns visitors into conversations and customers.",
    description:
      "Modern websites and product MVPs built to look executive, load fast, and convert — from marketing sites to working software.",
    items: ["Websites", "SaaS MVPs", "Dashboards", "Product Launches"],
  },
  {
    icon: Clapperboard,
    title: "AI Videos, Animations & Video Editing",
    outcome: "Clear, polished video that explains the offer, builds trust, and supports growth.",
    description:
      "AI video production, promotional and explainer animations, short-form clips, and professional video editing for brands, interviews, and campaigns.",
    items: ["AI Videos", "Animation Videos", "Explainer Clips", "Video Editing"],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  href?: string;
  ctaLabel?: string;
  secondaryHref?: string;
  secondaryCtaLabel?: string;
  status: "live" | "in-progress";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Callback Pro – AI Automation Solution",
    category: "AI Automation",
    description:
      "An AI-powered customer follow-up and callback management solution designed for service businesses. It focuses on missed-call recovery, lead information collection, follow-up coordination, and manager notifications.",
    tags: ["AI Automation", "Missed-Call Recovery", "Lead Capture", "Follow-up"],
    href: "https://callbackpro-demo.vercel.app/",
    ctaLabel: "Open Live Demo",
    secondaryHref: "https://lnkd.in/p/eDxu99TV",
    secondaryCtaLabel: "Video Demo",
    status: "live",
    featured: true,
  },
  {
    title: "AgentH – AI Employee Platform",
    category: "AI Platforms",
    description:
      "An AI employee platform designed to handle different business tasks through AI agents, including email management, communication, web research, document creation, social media tasks, and workflow execution.",
    tags: ["AI Agents", "Email", "Web Research", "Workflows"],
    href: "https://agenth.net/",
    ctaLabel: "Visit Website",
    status: "live",
    featured: true,
  },
  {
    title: "AgentR – AI Software Builder",
    category: "AI Platforms",
    description:
      "An AI-powered platform that allows users to describe their software ideas through a single prompt and generate software, websites, and applications.",
    tags: ["AI Builder", "Prompt to Product", "Websites", "Apps"],
    href: "https://agentr.net/",
    ctaLabel: "Visit Website",
    status: "live",
  },
  {
    title: "P2PI – Offline Communication Platform",
    category: "Communication",
    description:
      "A peer-to-peer communication project developed in collaboration with a classmate. It focuses on enabling communication between nearby compatible devices without traditional internet connectivity, using device-to-device connections and relay capabilities.",
    tags: ["Peer-to-Peer", "Offline", "Device-to-Device", "Relay"],
    href: "https://p2pi.net/",
    ctaLabel: "Visit Website",
    status: "live",
  },
  {
    title: "Mrs. Zoya – AI Language Learning Platform",
    category: "Education",
    description:
      "An AI-powered language learning platform that helps users learn different languages through interactive voice conversations, speaking practice, pronunciation assistance, and learning progress features.",
    tags: ["Voice AI", "Language Learning", "Speaking Practice", "Progress"],
    href: "https://mrszoya.com/",
    ctaLabel: "Visit Website",
    status: "live",
  },
  {
    title: "Franchiseee.com – Franchise Platform",
    category: "In Progress",
    description:
      "A platform designed to connect franchise brands, franchise opportunities, and entrepreneurs. Currently in active development and not officially launched yet.",
    tags: ["Franchise", "Marketplace", "In Development"],
    status: "in-progress",
  },
  {
    title: "Moonventa.com – AI Automation & Digital Agency",
    category: "In Progress",
    description:
      "An AI automation and digital solutions agency website currently in active development and not officially launched yet.",
    tags: ["Agency", "AI Automation", "Digital Solutions"],
    status: "in-progress",
  },
];

export const projectFilters = [
  "All",
  "AI Automation",
  "AI Platforms",
  "Communication",
  "Education",
  "In Progress",
];

export const franchiseInsights = {
  eyebrow: "Franchise Insights",
  title: "Conversations with franchise leaders from around the world.",
  description:
    "Franchise Insights is my international online interview series. I sit down with franchise founders, executives, consultants, and business leaders to unpack how franchise brands grow, operate, and expand.",
  platforms: ["YouTube", "LinkedIn", "Facebook", "TikTok"],
  highlights: [
    {
      title: "Founders & operators",
      text: "Interviews with people building and scaling franchise systems.",
    },
    {
      title: "Global conversations",
      text: "A network that already spans 20+ countries and 14+ interviews.",
    },
    {
      title: "Published widely",
      text: "Episodes shared across YouTube, LinkedIn, Facebook, and TikTok.",
    },
  ],
};

export const primarySpecialization = {
  label: "Business Growth Partner",
  title: "End-to-end systems that help companies grow",
  description:
    "I build more than websites, chatbots, and AI agents. I design business growth and operations solutions that capture leads, automate work, save time, and support revenue.",
  items: [
    "Lead Capture",
    "Workflow Automation",
    "AI Agents",
    "Chatbots",
    "Websites",
    "AI Videos",
    "Animation",
    "Video Editing",
  ],
};

export const skillCategories = [
  {
    icon: TrendingUp,
    title: "Business Growth Solutions",
    description:
      "Systems that help companies capture leads, automate operations, save time, and grow revenue.",
    items: [
      "Lead Capture",
      "Follow-up Systems",
      "CRM Automation",
      "Operations Workflows",
      "Business Process Design",
      "Growth Systems",
    ],
  },
  {
    icon: Bot,
    title: "AI Automation, Agents & Chatbots",
    description:
      "Intelligent systems that qualify leads, answer customers, and execute multi-step business tasks.",
    items: [
      "AI Automation",
      "AI Agents",
      "AI Chatbots",
      "n8n",
      "Make",
      "Zapier",
      "Prompt Engineering",
      "API Integrations",
    ],
  },
  {
    icon: Globe,
    title: "Full-Stack Websites & Products",
    description:
      "Production-ready websites, SaaS MVPs, and web apps built from interface to backend.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "SaaS MVPs",
    ],
  },
  {
    icon: Clapperboard,
    title: "AI Videos, Animation & Editing",
    description:
      "AI video production, promotional and explainer animations, short-form clips, and professional editing.",
    items: [
      "AI Videos",
      "Animation Videos",
      "Explainer Animations",
      "Promotional Videos",
      "Short-Form Clips",
      "Video Editing",
      "Interview Production",
    ],
  },
];

export const timeline = [
  {
    year: "2021",
    title: "First Line of Code",
    description:
      "Started learning web development out of curiosity, building small tools and websites for fun.",
  },
  {
    year: "2022",
    title: "Full-Stack Foundations",
    description:
      "Went deep into React, Node.js and databases, shipping real projects and early freelance work.",
  },
  {
    year: "2023",
    title: "AI & Automation Focus",
    description:
      "Started specializing in AI agents and automation with n8n, Make, and Zapier for real business workflows.",
  },
  {
    year: "2024",
    title: "Founded Franchiseee.com",
    description:
      "Began building Franchiseee.com, a franchise platform that is still in active development and not yet launched.",
  },
  {
    year: "2025",
    title: "Franchise Insights",
    description:
      "Launched an international interview series with franchise founders, executives, consultants, and business leaders.",
  },
  {
    year: "2026",
    title: "Building Real Products",
    description:
      "Shipping AI automation systems, agent platforms, and web products while Moonventa.com and Franchiseee.com remain in progress.",
  },
];

export const socialLinks = [
  {
    platform: "LinkedIn",
    label: "Professional journey, Franchise Insights, and client work",
    url: links.linkedin,
  },
  {
    platform: "YouTube",
    label: "Franchise Insights episodes and AI demos",
    url: links.youtube,
  },
  {
    platform: "Instagram",
    label: "Videos, behind-the-scenes, and updates",
    url: links.instagram,
  },
  {
    platform: "Facebook",
    label: "Interviews, published work, and updates",
    url: links.facebook,
  },
];

export const connectLinks = [
  ...socialLinks,
  {
    platform: "Calendly",
    label: "Book a 30-minute intro call",
    url: links.calendly,
  },
];
