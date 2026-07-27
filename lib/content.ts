import {
  LayoutTemplate,
  Megaphone,
  Database,
  CalendarClock,
  Mailbox,
  CreditCard,
  Gauge,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    icon: LayoutTemplate,
    title: "High-Converting Websites & Landing Pages",
    description:
      "Direct-response layouts built for maximum conversion speed and retention.",
    features: [
      "Conversion-first page architecture",
      "Sub-second load performance",
      "A/B-ready modular sections",
    ],
  },
  {
    icon: Megaphone,
    title: "Paid Ads & Acquisition Campaigns",
    description:
      "Targeted ad strategies designed to drive predictable, qualified traffic.",
    features: [
      "Meta, Google & YouTube funnels",
      "Creative testing frameworks",
      "ROAS-focused optimization",
    ],
  },
  {
    icon: Database,
    title: "Backend Booking CRM Integration",
    description:
      "Automated lead tracking and custom CRM pipelines to handle leads effortlessly.",
    features: [
      "Custom pipeline stages",
      "Lead scoring & routing",
      "Real-time sync across tools",
    ],
  },
  {
    icon: CalendarClock,
    title: "Backend Calendar & Booking Systems",
    description:
      "Frictionless, automated client scheduling directly synced with calendar infrastructure.",
    features: [
      "Two-way calendar sync",
      "Automated reminders",
      "Round-robin team routing",
    ],
  },
  {
    icon: Mailbox,
    title: "Backend Email & Workflow Automation",
    description:
      "Automated nurture sequences, lead follow-ups, and trigger-based workflows.",
    features: [
      "Behavioral trigger flows",
      "Multi-channel nurture",
      "Deliverability tuning",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment Processing Infrastructure",
    description:
      "Secure, seamless payment integrations and automated billing solutions.",
    features: [
      "Stripe & checkout flows",
      "Subscriptions & invoicing",
      "PCI-compliant handling",
    ],
  },
  {
    icon: Gauge,
    title: "Website Engine & SEO Optimizations",
    description:
      "Technical speed optimization, SEO architecture, and search visibility setup.",
    features: [
      "Core Web Vitals tuning",
      "Structured data & schema",
      "Search-ready site architecture",
    ],
  },
];

export interface Step {
  number: string;
  title: string;
  description: string;
}

export const steps: Step[] = [
  {
    number: "01",
    title: "Audit & Strategy Call",
    description:
      "Map out the entire frontend and backend conversion system — from first click to closed revenue.",
  },
  {
    number: "02",
    title: "Build & Automation Setup",
    description:
      "Rapid development of high-converting landing pages and CRM workflows wired for scale.",
  },
  {
    number: "03",
    title: "Launch & Scale",
    description:
      "Continuous acquisition campaigns, tracking, and backend optimization that compounds.",
  },
];

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Book a Call", href: "#booking" },
];
