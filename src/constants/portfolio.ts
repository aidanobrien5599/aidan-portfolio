export type WindowState = "open" | "minimized" | "maximized" | "closed";

export const links = {
  github: "https://github.com/aidanobrien5599",
  linkedin: "https://www.linkedin.com/in/aidan-o-brien-393486274/",
  chess: "https://chess.com/member/aidanob917",
  email: "mailto:aidan.obrienn67@gmail.com",
  resume: "/OBRIEN_AIDAN_RESUME.pdf",
  badgerbase: "https://badgerbase.app",
  marchmadness: "https://github.com/aidanobrien5599/MarchMadnessPredictor",
};

export type Project = {
  title: string;
  /** Omitted for projects without a public page (private or unpublished repos). */
  href?: string;
  description: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "BadgerBase",
    href: links.badgerbase,
    description:
      "A course discovery tool for UW-Madison students. 2,000+ users use it to find, compare, and plan courses. Built with Next.js on top of a custom data pipeline scraping Madgrades, RateMyProfessor, and the university's course catalog.",
    stack: ["Next.js", "Hono", "Bun", "PostgreSQL", "Redis", "MCP"],
  },
  {
    title: "smartpaste",
    href: "https://github.com/aidanobrien5599/smartpaste",
    description:
      "A Chrome extension and CLI that fills out job applications from my own resume. Hit Cmd+V in a field and it pastes the answer that field is asking for, picked from my resume by TypeSafe's Jev. In a head-to-head on real application forms it filled 75% of fields to Simplify's 59%.",
    stack: ["TypeScript", "Chrome Extension", "Jev", "pdf.js"],
  },
  {
    title: "Local Inference Lab",
    description:
      "Turning my MacBook into an instrumented LLM inference lab. I run parallel coding agents against a locally served, quantized model and predict throughput and memory limits from the hardware's specs before measuring them.",
    stack: ["llama.cpp", "Python", "Metal", "GGUF"],
  },
  {
    title: "March Madness Predictor",
    href: links.marchmadness,
    description:
      "My annual attempt to crack March Madness with historical data. Proud winner of the $100 grand prize in my Jersey Shore friends' 2026 pool.",
    stack: ["Python", "XGBoost", "LightGBM", "scikit-learn"],
  },
  {
    title: "This website",
    href: "https://github.com/aidanobrien5599/aidan-portfolio",
    description:
      "This portfolio has been through several iterations, from a janky template site to a plain HTML page. This summer it became what you're looking at now, because I wanted a balance between fun and fresh, but still plain and readable.",
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
  },
];

export type ReadingItem = {
  title: string;
  href: string;
};

export const reading: ReadingItem[] = [
  { title: "Attention Is All You Need", href: "https://arxiv.org/abs/1706.03762" },
  { title: "Matryoshka Representation Learning", href: "https://arxiv.org/abs/2205.13147" },
  { title: "MatFormer: Nested Transformer for Elastic Inference", href: "https://arxiv.org/abs/2310.07707" },
  { title: "Making Deep Learning Go Brrrr From First Principles", href: "https://horace.io/brrr_intro.html" },
  { title: "Hazy Research blog", href: "https://hazyresearch.stanford.edu/blog" },
];

export type MenuItem = {
  label: string;
  action?: string;
  href?: string;
  divider?: boolean;
};

export const menuItemsConfig: Record<string, MenuItem[]> = {
  File: [
    { label: "About Aidan", action: "restore" },
    { label: "divider", divider: true },
    { label: "Open Resume", href: links.resume },
  ],
  View: [
    { label: "Maximize", action: "maximize" },
    { label: "Minimize", action: "minimize" },
    { label: "divider", divider: true },
    { label: "Restore Default", action: "restoreDefault" },
  ],
  Go: [
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    { label: "Chess.com", href: links.chess },
    { label: "divider", divider: true },
    { label: "BadgerBase", href: links.badgerbase },
  ],
  Help: [
    { label: "Email Aidan", href: links.email },
  ],
};

export type DockItemConfig = {
  id: string;
  label?: string;
  emoji?: string;
  icon?: string;
  iconCover?: boolean;
  bg?: string;
  border?: string;
  href?: string;
  actionType?: "terminal" | "browser" | "settings" | "doom";
};

export const dockItemsConfig: DockItemConfig[] = [
  { id: "terminal", label: "Terminal", actionType: "terminal", bg: "#1A1A1A", border: "#333" },
  { id: "browser", label: "Browser", emoji: "🌐", actionType: "browser", bg: "#3B82F6", border: "#2563EB" },
  { id: "settings", label: "Settings", emoji: "⚙️", actionType: "settings", bg: "#6B7280", border: "#4B5563" },
  { id: "doom", label: "DOOM", icon: "/images/doom.webp", iconCover: true, actionType: "doom", bg: "#8B0000", border: "#5C0000" },
  { id: "resume", label: "Resume", emoji: "📄", bg: "#E8E8E8", border: "#CCC", href: links.resume },
  { id: "sep" },
  { id: "github", label: "GitHub", icon: "/images/github.svg", bg: "var(--github-icon-bg)", border: "var(--github-icon-border)", href: links.github },
  { id: "linkedin", label: "LinkedIn", icon: "/images/icons8-linkedin-144.png", bg: "#0A66C2", border: "#0858A8", href: links.linkedin },
  { id: "chess", label: "Chess", icon: "/images/chess.png", bg: "#769656", border: "#5A7A40", href: links.chess },
];

export type DesktopIconConfig = {
  emoji?: string;
  icon?: string;
  iconCover?: boolean;
  label: string;
  href?: string;
  actionType?: "browser" | "settings" | "doom" | "blog";
};

export const desktopIconsConfig: DesktopIconConfig[] = [
  { emoji: "📁", label: "Blog", actionType: "blog" },
  { emoji: "📄", label: "resume.pdf", href: links.resume },
  { icon: "/images/github.svg", label: "GitHub", href: links.github },
  { icon: "/images/icons8-linkedin-144.png", label: "LinkedIn", href: links.linkedin },
  { icon: "/images/chess.png", label: "Chess.com", href: links.chess },
  { emoji: "🌐", label: "Browser", actionType: "browser" },
  { emoji: "⚙️", label: "Settings", actionType: "settings" },
  { icon: "/images/doom.webp", iconCover: true, label: "DOOM", actionType: "doom" },
];
