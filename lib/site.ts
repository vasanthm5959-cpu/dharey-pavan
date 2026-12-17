export const SITE = {
  name: "PS Technology Solutions",
  url: "https://pstechnologysolutions.in",
  tagline: "IT services and consulting in Chennai, India",
  description:
    "PS Technology Solutions is a Chennai-based IT services and consulting company building custom software, cloud and DevOps, automation, cybersecurity, data and managed IT support for businesses that move fast.",
  email: "admin@pstechnologysolutions.in",
  address: {
    full: "PS Technology Solutions, No.8/25A, Kuppusami Street, Vetri Nagar, Chennai, Tamil Nadu, 600082",
    street: "No.8/25A, Kuppusami Street, Vetri Nagar",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600082",
    country: "IN",
  },
} as const;

export const NAV = [
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
  { href: "#why", label: "Why us" },
  { href: "#industries", label: "Industries" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export const ROTATOR_WORDS = ["software", "cloud", "automation", "security", "data"] as const;

export const HERO = {
  eyebrow: "IT services & consulting · Chennai",
  before: "Smarter",
  after: "for businesses that move fast.",
  lead: "We design, build and run the technology behind growing businesses: practical software, dependable cloud, and security you can trust.",
  primaryCta: { href: "#contact", label: "Talk to us" },
  secondaryCta: { href: "#services", label: "Explore services" },
};

export const TRUST = [
  { title: "Chennai-based", text: "Local team, working with businesses everywhere" },
  { title: "Built around you", text: "Solutions shaped to your process, not the other way round" },
  { title: "Security-minded", text: "Safe defaults from the first line of code" },
  { title: "Plain communication", text: "Clear scope, honest timelines, no jargon" },
];

export const SERVICES = [
  {
    id: "software",
    title: "Custom Software",
    text: "Web and business applications designed around your workflows, built to be maintainable and ready to grow.",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    text: "Cloud setup, migration and CI/CD pipelines that make releases routine, repeatable and reliable.",
  },
  {
    id: "automation",
    title: "Automation & Integration",
    text: "Connect your tools and remove repetitive manual work with APIs, workflows and scheduled jobs.",
  },
  {
    id: "security",
    title: "Cybersecurity",
    text: "Security reviews, hardening and good practice that reduce risk across your apps, accounts and infrastructure.",
  },
  {
    id: "data",
    title: "Data & Analytics",
    text: "Organise your data and turn it into dashboards and reports your team can actually act on.",
  },
  {
    id: "managed",
    title: "Managed IT & Support",
    text: "Day-to-day monitoring, maintenance and responsive support so your systems keep running.",
  },
] as const;

export const MARQUEE = [
  "Custom Software",
  "Cloud & DevOps",
  "Automation",
  "Cybersecurity",
  "Data & Analytics",
  "Managed IT",
  "Integration",
  "IT Consulting",
];

export const APPROACH = [
  { step: "01", title: "Discover", text: "We listen first: your goals, constraints and the problem behind the request." },
  { step: "02", title: "Plan", text: "A clear scope, architecture and timeline you can review before work begins." },
  { step: "03", title: "Build", text: "Iterative delivery with regular demos, so you see progress and can steer it." },
  { step: "04", title: "Launch & Support", text: "A careful rollout, then ongoing monitoring, fixes and improvements." },
];

export const WHY = {
  title: "Technology partners, not just vendors",
  points: [
    { title: "Right-sized solutions", text: "We recommend what fits your stage and budget, not the biggest stack." },
    { title: "Transparent process", text: "You always know what is being built, why, and what comes next." },
    { title: "Security and quality built in", text: "Reviews, testing and sensible defaults are part of delivery, not extras." },
    { title: "Support after launch", text: "We stay available to maintain, monitor and improve what we ship." },
  ],
  techTitle: "Technologies we work with",
  tech: [
    "TypeScript", "React", "Next.js", "Node.js", "Python", "Java", ".NET",
    "PostgreSQL", "MySQL", "MongoDB", "AWS", "Microsoft Azure", "Google Cloud",
    "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux",
  ],
};

export const INDUSTRIES = [
  { title: "Retail & E-commerce", text: "Storefronts, inventory and order workflows." },
  { title: "Manufacturing", text: "Process automation and operational reporting." },
  { title: "Healthcare", text: "Secure systems and records handling." },
  { title: "Education", text: "Learning platforms and administration tools." },
  { title: "Finance & Services", text: "Internal tools, integrations and data security." },
  { title: "Startups", text: "Fast, sensible MVPs that can scale later." },
];

export const ABOUT = {
  title: "About PS Technology Solutions",
  paragraphs: [
    "PS Technology Solutions is an IT services and consulting company based in Chennai, Tamil Nadu. We help businesses plan, build and run the technology they depend on.",
    "Our approach is simple: understand the problem, propose a practical solution, deliver it in clear steps, and keep supporting it once it is live.",
  ],
};

export const CTA = {
  title: "Have a project or a problem to solve?",
  text: "Tell us what you are working on. We will reply with honest, practical next steps.",
  label: "Get in touch",
  href: "#contact",
};

export const CONTACT = {
  title: "Let's talk",
  text: "Send us a message and we will get back to you by email.",
  services: [
    "Custom Software",
    "Cloud & DevOps",
    "Automation & Integration",
    "Cybersecurity",
    "Data & Analytics",
    "Managed IT & Support",
    "Something else",
  ],
};
