import {
  Bot,
  MessageSquare,
  Mic,
  Workflow,
  MessageCircle,
  Globe,
  Layers,
  LayoutDashboard,
  Plug,
} from "lucide-react";

export const identity = {
  name: "Hesham Jamil",
  alias: "Hesham Jamil FranchiseWala",
  role: "AI Automation Engineer & Full-Stack Developer",
  founderOf: "Franchiseee.com",
  hostOf: "Franchise Insights",
  location: "Abbottabad / Islamabad, Pakistan",
  locationShort: "Pakistan",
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
  { label: "Contact", href: "#contact" },
];

export const typewriterRoles = [
  "AI Automation Engineer",
  "Full-Stack Developer",
  "Founder of Franchiseee.com",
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
    value: "AI · Automation · Full-Stack",
    detail: "What I design and ship",
  },
];

export const services = [
  {
    icon: Bot,
    title: "AI Automation",
    description: "Turn repetitive operations into autonomous workflows.",
  },
  {
    icon: MessageSquare,
    title: "AI Chatbots",
    description: "Intelligent conversations that qualify leads and support customers.",
  },
  {
    icon: Mic,
    title: "AI Voice Agents",
    description: "Always-on voice agents for calls, bookings and support.",
  },
  {
    icon: Workflow,
    title: "CRM Automation",
    description: "Automated lead pipelines, follow-ups and customer workflows.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Automation",
    description: "Scalable WhatsApp workflows for support, sales and engagement.",
  },
  {
    icon: Globe,
    title: "Website Development",
    description: "High-performance digital experiences built to convert.",
  },
  {
    icon: Layers,
    title: "SaaS Development",
    description: "Production-ready SaaS products built from architecture to launch.",
  },
  {
    icon: LayoutDashboard,
    title: "Custom Dashboards",
    description: "Real-time business intelligence designed for faster decisions.",
  },
  {
    icon: Plug,
    title: "API Integrations",
    description: "Connect the tools your business already depends on.",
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
  label: "Primary Specialization",
  title: "AI Automation Engineer",
  description:
    "Practical AI automations, agents, chatbots, and full-stack products that save businesses time and keep leads moving.",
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
};

export const skillCategories = [
  {
    title: "AI Engineering",
    description: "Building intelligent systems that can reason, interact and execute.",
    items: [
      "AI Automation",
      "AI Agents",
      "AI Chatbots",
      "OpenAI",
      "Claude API",
      "Prompt Engineering",
      "Agent Workflows",
    ],
  },
  {
    title: "Full-Stack Engineering",
    description: "Building production-ready products from interface to backend.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "PHP",
      "MySQL",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "REST APIs",
    ],
  },
  {
    title: "Automation & Systems",
    description: "Connecting tools, data and operations into reliable systems.",
    items: [
      "n8n",
      "Make.com",
      "Zapier",
      "CRM Automation",
      "WhatsApp Automation",
      "Webhooks",
      "API Integrations",
      "Business Workflows",
    ],
  },
  {
    title: "Graphic Design",
    description:
      "Creating polished visual systems and digital assets with strong brand direction.",
    items: [
      "Graphic Design",
      "Brand Design",
      "Social Media Design",
      "UI Visual Design",
      "Marketing Creatives",
      "Digital Assets",
    ],
  },
  {
    title: "Video & Digital Production",
    description: "Turning ideas into polished visual and digital experiences.",
    items: [
      "Video Editing",
      "Short-Form Content",
      "Promotional Videos",
      "Cinematic Editing",
      "Social Media Content",
      "Digital Product Design",
      "UI/UX",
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
    label: "Professional journey",
    url: links.linkedin,
  },
  {
    platform: "YouTube",
    label: "Franchise Insights & builds",
    url: links.youtube,
  },
  {
    platform: "Instagram",
    label: "Creative work and updates",
    url: links.instagram,
  },
  {
    platform: "Facebook",
    label: "Work, interviews, and updates",
    url: links.facebook,
  },
];
