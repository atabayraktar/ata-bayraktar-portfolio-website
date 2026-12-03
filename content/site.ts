export type L10n = { tr: string; en: string };

export const site = {
  name: "Ata Bayraktar",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://atabayraktar.com",
  email: "atabayraktar17@gmail.com",
  github: "https://github.com/atabayraktar",
  linkedin: "https://www.linkedin.com/in/ata-bayraktar/",
  showPhone: false,
  location: { city: "Çanakkale", lat: 40.155, lon: 26.414 },
  openForProjects: true,
  cv: { tr: "/cv/ata-bayraktar-cv-tr.pdf", en: "/cv/ata-bayraktar-cv-en.pdf" },
} as const;

const tech = (...n: [string, string][]) => n.map(([name, icon]) => ({ name, icon: `/stack/${icon}.svg` }));

export const stackGroups = {
  frontend: tech(["TypeScript", "typescript"], ["JavaScript", "javascript"], ["React", "react"], ["Next.js", "nextjs"], ["Redux / Redux Toolkit", "redux"], ["Tailwind CSS", "tailwind"], ["Sass", "sass"], ["HTML5", "html"], ["CSS3", "css"], ["jQuery", "jquery"], ["Framer Motion", "framer"], ["Shopify", "shopify"], ["Liquid", "liquid"]),
  backend: tech(["Node.js", "nodejs"], ["Express", "express"], ["C#", "csharp"], ["ASP.NET Core MVC / Razor", "dotnet"], ["Firebase", "firebase"], ["AWS", "aws"], ["Vercel", "vercel"]),
  ai: tech(["Claude Code", "claude"], ["Git", "git"], ["GitHub", "github"], ["Figma", "figma"], ["Jira", "jira"], ["Trello", "trello"], ["Zeplin", "zeplin"]),
};

export const skills = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Redux / Redux Toolkit", "HTML", "CSS", "Sass",
  "Tailwind", "jQuery", "ASP.NET Core MVC / Razor", "Firebase", "Git/GitHub", "Figma", "Zeplin", "Jira",
  "Trello", "Claude Code (multi-agent pipeline, custom skill)",
];
