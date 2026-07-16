import {
  Boxes,
  Code2,
  Gauge,
  LayoutDashboard,
  Palette,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";

export const skillHighlights = [
  {
    title: "Frontend",
    subtitle: "React, Next.js, TypeScript, Tailwind CSS",
    icon: Code2,
  },
  {
    title: "Backend",
    subtitle: "Node.js, Express.js, MongoDB, REST APIs",
    icon: Server,
  },
  {
    title: "Tools",
    subtitle: "Git, GitHub, VS Code, Deployment",
    icon: Wrench,
  },
];

export const projects = [
  {
    title: "NOVA Analytics",
    category: "SaaS dashboard",
    description:
      "A dense analytics interface with modular cards, calm hierarchy, and fast scanning for business teams.",
    stack: ["Next.js", "CSS Modules", "Charts"],
    image: "/portfolio-command-center.png",
    alt: "Futuristic analytics dashboard on a developer workstation",
  },
  {
    title: "Luma Studio",
    category: "Creative portfolio",
    description:
      "A premium personal brand site designed around large visuals, confident spacing, and memorable motion-ready sections.",
    stack: ["React", "Next Image", "Design System"],
    image: "/portfolio-command-center.png",
    alt: "Premium portfolio interface displayed in a cinematic workspace",
  },
  {
    title: "Pulse Commerce",
    category: "Product experience",
    description:
      "A conversion-focused storefront concept with clear product storytelling and polished responsive layouts.",
    stack: ["Next.js", "Routing", "UI Design"],
    image: "/portfolio-command-center.png",
    alt: "Polished product dashboard and interface composition",
  },
  {
    title: "Atlas Booking",
    category: "Service platform",
    description:
      "A clean booking flow with trust signals, compact information architecture, and mobile-first interaction patterns.",
    stack: ["React", "Accessibility", "Forms"],
    image: "/portfolio-command-center.png",
    alt: "Modern interface scene representing a service platform project",
  },
];

export const services = [
  {
    title: "Interface Design",
    description:
      "Visual systems, responsive layouts, and polished details that make a portfolio feel premium.",
    icon: Palette,
  },
  {
    title: "Next.js Builds",
    description:
      "Page-based routing, server components, metadata, optimized images, and deploy-ready structure.",
    icon: Gauge,
  },
  {
    title: "Component Systems",
    description:
      "Reusable sections and data-driven cards that keep the project clean and easy to extend.",
    icon: Boxes,
  },
];

export const skills = [
  "React",
  "Next.js",
  "JavaScript",
  "CSS Modules",
  "Tailwind CSS",
  "Responsive Design",
  "UI Systems",
  "Git",
];

export const timeline = [
  {
    year: "Now",
    title: "Building production-style checkpoints",
    description:
      "Practicing professional project structure, routing, styling, and deploy-ready Next.js habits.",
  },
  {
    year: "2026",
    title: "Front-end bootcamp growth",
    description:
      "Turning React fundamentals into complete interfaces with strong layouts and reusable components.",
  },
  {
    year: "Next",
    title: "Junior developer opportunity",
    description:
      "Ready to contribute to teams that care about quality, speed, and clean user experiences.",
  },
];

export const contactLinks = [
  { label: "Email", value: "ahmedzemmouche@gmail.com", href: "mailto:ahmedzemmouche@gmail.com" },
  { label: "GitHub", value: "github.com/ahmed-kx", href: "https://github.com/ahmed-kx/" },
  { label: "LinkedIn", value: "linkedin.com/in/ahmed", href: "https://linkedin.com/" },
];

export const principles = [
  { icon: LayoutDashboard, text: "Every page has a clear route and purpose." },
  { icon: ShieldCheck, text: "The code is organized for review and deployment." },
];
