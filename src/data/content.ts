import {
  Bot,
  Clapperboard,
  Globe,
  Search,
  Target,
  TrendingUp,
} from "lucide-react";

export const identity = {
  name: "Hesham Jamil",
  alias: "Hesham Jamil FranchiseWala",
  role: "AI Automation Engineer & Full-Stack Developer",
  founderOf: "Franchiseee.com",
  hostOf: "Franchise Insights",
  location: "Islamabad, Pakistan",
  locationShort: "Islamabad",
  email: "heshamjamil374@gmail.com",
  emailAlt: "heshamfranchiseee@gmail.com",
  phone: "03709028393",
};

export const links = {
  email: "mailto:heshamjamil374@gmail.com",
  emailAlt: "mailto:heshamfranchiseee@gmail.com",
  calendly: "https://calendly.com/heshamjamil374/30min",
  linkedin: "https://www.linkedin.com/in/hesham-jamil-franchisewala-a31630345/",
  youtube: "https://youtube.com/@heshamjamil-d3t",
  facebook: "https://www.facebook.com/share/1Ny7yf8KSX/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/heshamjamilfranchisewala/",
  whatsapp:
    "https://wa.me/923709028393?text=Hi%20Hesham%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Insights", href: "#insights" },
  { label: "Journey", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Connect", href: "#connect" },
  { label: "Contact", href: "#contact" },
];

export const heroTypeLines = [
  "AI Automation & Workflow Systems",
  "Founder of Franchiseee.com",
  "Host of Franchise Insights · 20+ Countries",
  "High-Converting Websites & AI Agents",
  "AI Videos, Animations & Brand Graphics",
] as const;

export const stats = [
  {
    label: "Countries",
    value: "20+",
    detail: "Founders, executives, and franchise leaders",
  },
  {
    label: "Live Products",
    value: "7+",
    detail: "Live builds and active products",
  },
  {
    label: "Franchise Interviews",
    value: "14+",
    detail: "Franchise Insights conversations",
  },
  {
    label: "Core Practice",
    value: "Growth · AI · Media",
    detail: "Systems, software, and creative execution",
  },
];

export const aboutStory = [
  "I'm Hesham Jamil FranchiseWala — an AI Automation Engineer, Full\u2011Stack Developer, Founder of Franchiseee.com, and Host of Franchise Insights. I help businesses turn messy operations into systems that actually move work forward.",
  "I'm based in Islamabad, Pakistan, and I work globally with founders, executives, and franchising leaders across 20+ countries. The conversations I host on Franchise Insights keep me close to how real companies grow, stall, and recover.",
  "My work combines technical execution with business thinking and creative media. I build AI agents, workflow automation, websites, and chatbots, then support the same companies with graphics, animation, and video editing so the offer is clear and the operations stay reliable.",
  "I have led marketing and franchising initiatives at Rehan School, and I build real-world products from concept to working systems. The goal is always practical: solve the operational problem, save the team time, and help the company grow faster.",
];

export const aboutFacts = [
  { label: "Name", value: "Hesham Jamil FranchiseWala" },
  { label: "Based in", value: "Islamabad, Pakistan" },
  { label: "Working with", value: "Founders, executives, and franchise leaders" },
  { label: "Reach", value: "20+ countries" },
  { label: "Founder of", value: "Franchiseee.com" },
  { label: "Host of", value: "Franchise Insights" },
  { label: "Experience", value: "Marketing & franchising at Rehan School" },
];

export const aboutPillars = [
  {
    title: "Who I am",
    text: "A founder-engineer who thinks in business outcomes first, then builds the software, automation, and media to match.",
  },
  {
    title: "What I do",
    text: "AI agents, workflow automation, websites, chatbots, graphics, animation, video editing, and competitor research.",
  },
  {
    title: "How I work",
    text: "I diagnose the bottleneck, design a practical system, and ship something a team can actually use.",
  },
  {
    title: "How I help",
    text: "I recover leads, remove repetitive work, clarify the offer, and give companies a cleaner path to growth.",
  },
];

export const services = [
  {
    icon: Target,
    title: "Business Solutions & Problem Solving",
    outcome: "Diagnose the bottleneck, then build a system that solves the real operational problem.",
    description:
      "I work with companies to find where time, leads, and revenue are leaking, then design tailored systems that fix those problems and support measurable growth.",
    items: ["Problem Diagnosis", "Operations Design", "Growth Systems", "Execution Support"],
    featured: true,
  },
  {
    icon: Bot,
    title: "Workflow & AI Automation",
    outcome: "Automate any workflow a business needs — from first inquiry to follow-up and reporting.",
    description:
      "End-to-end automation with n8n, Make, Zapier, AI agents, chatbots, lead recovery, and CRM or email pipelines so the team spends less time on repetitive work.",
    items: ["n8n", "Make", "Zapier", "AI Agents", "Chatbots", "Lead Recovery", "CRM & Email"],
    featured: false,
  },
  {
    icon: Globe,
    title: "Websites & Digital Products",
    outcome: "A modern, high-converting site that turns visitors into customers.",
    description:
      "Responsive business websites, landing pages, and SaaS MVPs built to look executive, load fast, and support the way a company actually sells and operates.",
    items: ["Business Websites", "Landing Pages", "SaaS MVPs", "Dashboards"],
    featured: false,
  },
  {
    icon: Clapperboard,
    title: "Graphics, Animation Videos & Video Editing",
    outcome: "Brand visuals and video that explain the offer, build trust, and keep attention.",
    description:
      "Brand graphics, AI and explainer animation videos, and all types of video editing — short-form reels, podcast clips, and promotional videos.",
    items: ["Brand Graphics", "AI Animation", "Explainer Videos", "Reels", "Podcast Clips", "Promo Edits"],
    featured: false,
  },
  {
    icon: Search,
    title: "Business & Competitor Research",
    outcome: "Clear market, competitor, and lead insights that support smarter decisions.",
    description:
      "Market research, competitor analysis, lead research, and structured insights so founders and operators can see the landscape before they invest time or budget.",
    items: ["Market Research", "Competitor Analysis", "Lead Research", "Structured Insights"],
    featured: false,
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
    title: "Moonventa.com: AI Automation Agency",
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
  title: "Conversations with franchise leaders worldwide.",
  description:
    "An international interview series with franchise founders, executives, consultants, and business leaders on how brands grow, operate, and expand.",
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
    "I combine business problem-solving, workflow automation, websites, creative media, and research so a company can diagnose the issue and ship the fix.",
  items: [
    "Business Solutions",
    "Workflow Automation",
    "AI Agents",
    "Websites",
    "Graphics & Video",
    "Competitor Research",
  ],
};

export const skillCategories = [
  {
    icon: TrendingUp,
    title: "Business Solutions & Growth",
    description:
      "Diagnosing operational bottlenecks and designing systems that solve real business problems.",
    items: [
      "Problem Diagnosis",
      "Lead Capture",
      "Follow-up Systems",
      "CRM Automation",
      "Operations Workflows",
      "Growth Systems",
    ],
  },
  {
    icon: Bot,
    title: "Workflow & AI Automation",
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
    title: "Websites & Digital Products",
    description:
      "Production-ready websites, landing pages, SaaS MVPs, and web apps built from interface to backend.",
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
    title: "Graphics, Animation & Video",
    description:
      "Brand graphics, AI and explainer animations, short-form clips, podcast edits, and promotional video.",
    items: [
      "Brand Graphics",
      "AI Videos",
      "Animation Videos",
      "Explainer Animations",
      "Short-Form Reels",
      "Podcast Clips",
      "Video Editing",
    ],
  },
  {
    icon: Search,
    title: "Business & Competitor Research",
    description:
      "Market research, competitor analysis, and lead research that turn scattered information into decisions.",
    items: [
      "Market Research",
      "Competitor Analysis",
      "Lead Research",
      "Offer Positioning",
      "Structured Insights",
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
    title: "Rehan School & Franchise Insights",
    description:
      "Led marketing and franchising initiatives at Rehan School, and launched Franchise Insights with founders, executives, and business leaders.",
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
