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

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const typewriterRoles = [
  "Automation Expert",
  "AI Agent Developer",
  "AI Automation Engineer",
  "Full Stack Developer",
];

export const stats = [
  { label: "Projects Delivered", value: 40, suffix: "+" },
  { label: "Automations Built", value: 120, suffix: "+" },
  { label: "Happy Clients", value: 25, suffix: "+" },
  { label: "Years Building", value: 4, suffix: "+" },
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
  demo: string;
  demoNote?: string;
};

export const projects: Project[] = [
  {
    title: "Franchiseee.com Platform",
    category: "SaaS",
    description:
      "A full-stack franchise platform connecting franchise buyers with business opportunities, supported by automation, lead management and administrative tooling.",
    tags: ["Next.js", "TypeScript", "Supabase", "AI Automation"],
    demo: "https://franchiseee.com/",
  },
  {
    title: "Kakayzai.com",
    category: "Digital Product",
    description:
      "A digital product and laptop company focused on making affordable technology more accessible through modern products and digital experiences.",
    tags: ["E-commerce", "Next.js", "Digital Product"],
    demo: "https://kakayzai.com/",
  },
  {
    title: "AI Agent / Auto-Reply System",
    category: "AI Agents",
    description:
      "An AI-powered agent and automated reply system designed to handle conversations, respond to users and automate repetitive communication workflows.",
    tags: ["AI Agent", "Auto-Reply", "Automation"],
    demo: "http://moon.rehanschool.us/agent/",
    demoNote: "Demo Note · API integration required for live chat",
  },
  {
    title: "AI Sales Voice Agent",
    category: "AI Agents",
    description:
      "An AI voice agent that handles inbound sales calls, qualifies leads, and books meetings directly into the client's calendar.",
    tags: ["OpenAI", "Voice AI", "n8n", "CRM Automation"],
    demo: "#",
  },
  {
    title: "WhatsApp Support Bot",
    category: "Automation",
    description:
      "An automated WhatsApp support system that resolves common queries instantly and escalates complex ones to a human.",
    tags: ["WhatsApp API", "n8n", "Claude API"],
    demo: "#",
  },
  {
    title: "Client Analytics Dashboard",
    category: "Dashboards",
    description:
      "A real-time custom dashboard aggregating multi-source business data for a growing e-commerce brand.",
    tags: ["React", "PostgreSQL", "REST APIs"],
    demo: "#",
  },
  {
    title: "CRM Lead Automation Engine",
    category: "Automation",
    description:
      "A background automation engine that enriches, scores, and routes inbound leads across a sales CRM in real time.",
    tags: ["Make.com", "Zapier", "APIs"],
    demo: "#",
  },
  {
    title: "Premium Agency Website",
    category: "Web Development",
    description:
      "A high-conversion marketing website with premium motion design, built for a boutique consulting agency.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    demo: "#",
  },
];

export const projectFilters = [
  "All",
  "SaaS",
  "Digital Product",
  "AI Agents",
  "Automation",
  "Dashboards",
  "Web Development",
];

export const primarySpecialization = {
  label: "Primary Specialization",
  title: "AI Specialist",
  description:
    "AI automation, intelligent agents, business workflows and production-ready AI systems.",
  items: [
    "AI Automation",
    "AI Agents",
    "AI Chatbots",
    "AI Voice Agents",
    "Prompt Engineering",
    "OpenAI",
    "Claude API",
    "Agent Workflows",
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
      "AI Voice Agents",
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
      "Started learning web development out of pure curiosity, building small tools and websites for fun.",
  },
  {
    year: "2022",
    title: "Full Stack Foundations",
    description:
      "Went deep into React, Node.js and databases, shipping real projects and freelance work for early clients.",
  },
  {
    year: "2023",
    title: "AI & Automation Focus",
    description:
      "Started specializing in AI agents and automation, building chatbots, workflows and integrations for businesses.",
  },
  {
    year: "2024",
    title: "Founded Franchiseee.com",
    description:
      "Launched Franchiseee.com, a platform built end-to-end with automated systems powering its operations.",
  },
  {
    year: "2025",
    title: "Scaling Client Systems",
    description:
      "Began building premium AI automations, voice agents and dashboards for clients across multiple industries.",
  },
  {
    year: "2026",
    title: "Building the Future",
    description:
      "Continuing to build AI-first products and business systems that save companies time and grow revenue.",
  },
];

export const testimonials = [
  {
    name: "Ahmed Raza",
    role: "Founder, Retail Brand",
    quote:
      "Hesham automated our entire lead follow-up process. What used to take our team hours now happens instantly, and our close rate went up noticeably.",
  },
  {
    name: "Sarah Malik",
    role: "Operations Lead, Consulting Firm",
    quote:
      "The AI voice agent he built handles our inbound calls better than we expected. Clients often don't realize it's automated until we tell them.",
  },
  {
    name: "Daniyal Khan",
    role: "CEO, E-commerce Startup",
    quote:
      "Working with Hesham felt like working with a senior engineer, not a junior. The dashboard he built gives us visibility we never had before.",
  },
  {
    name: "Fatima Noor",
    role: "Marketing Director",
    quote:
      "Our WhatsApp automation now handles 70% of customer questions without any human involvement. It paid for itself within the first month.",
  },
];
