import type { L10n } from "./site";
import { adImage } from "./ads";

/** Small experience box. slug = project card to scroll to; name/note/stack default to that project. */
export type Box = { slug: string; name?: string; img?: string; note?: L10n; stack?: string[] };
export type Group = { label?: string; boxes: Box[] };

export type Company = {
  slug: string;
  name: L10n;
  role: L10n;
  type: L10n;
  place: L10n;
  period: L10n;
  points: L10n[];
  groups?: Group[];
};

export const experience: Company[] = [
  {
    slug: "freelance",
    name: { tr: "Serbest", en: "Self-employed" },
    role: { tr: "Freelance Full Stack Web Developer", en: "Freelance Full Stack Web Developer" },
    type: { tr: "Serbest", en: "Self-employed" },
    place: { tr: "Çanakkale / Uzaktan", en: "Çanakkale / Remote" },
    period: { tr: "Şubat 2026 – günümüz", en: "Feb 2026 – present" },
    points: [
      { tr: "Hukuk büroları, klinikler, mimarlık ve inşaat firmaları, e-ticaret markaları için web sitelerini baştan sona kuruyorum.", en: "I build websites end to end for small businesses: law firms, clinics, architecture studios, construction companies, e-commerce brands." },
      { tr: "Tüm süreci üstleniyorum: gereksinimler, tasarım, geliştirme, SEO, alan adı/hosting ve yayına alma.", en: "I cover the full process: requirements, design, development, SEO, domain/hosting and deployment." },
      { tr: "Shopify mağazaları kuruyor ve yeniliyorum (tema özelleştirme, arayüz).", en: "I build and redesign Shopify stores (theme customisation, UI)." },
      { tr: "Claude Code ile kendi AI destekli geliştirme hattını (planlayıcı, geliştirici, gözden geçirici) her projede geliştiriyorum; front-end'den full-stack'e bu sayede geçtim. Firebase Hosting ve Shopify'a yayınlıyorum.", en: "I refine my own AI-assisted pipeline with Claude Code (planner, developer, reviewer) on every project, which took me from front-end to full-stack. I deploy on Firebase Hosting and Shopify." },
    ],
    groups: [{ boxes: ["gizem-sinmaz", "ekin-nohutcu", "vision-detail", "nip-mimarlik", "postacilar-yapi", "sienna-art-studio", "k2-legal", "soft-tension-lab", "dentilion"].map((slug) => ({ slug })) }],
  },
  {
    slug: "kizlarsoruyor",
    name: { tr: "KızlarSoruyor", en: "KızlarSoruyor" },
    role: { tr: "Front-End Developer", en: "Front-End Developer" },
    type: { tr: "Tam zamanlı", en: "Full-time" },
    place: { tr: "Uzaktan", en: "Remote" },
    period: { tr: "Eylül 2024 – Şubat 2026", en: "Sep 2024 – Feb 2026" },
    points: [
      { tr: "Tasarım, ürün ve back-end ekipleriyle çalıştım; yeni özellikler geliştirdim, eskimiş bölümleri modernleştirdim, siteyi sürdürdüm.", en: "I worked with design, product and back-end teams: new features, modernised outdated sections, maintained the site." },
      { tr: "Uzun süredir çalışan interaktif reklam modellerini devraldım ve 14 marka için yenilerini geliştirdim.", en: "I took over long-standing interactive ad models and built new ones for 14 brands." },
      { tr: "Platformun öncü AI özelliklerinin front-end'ini geliştirdim.", en: "I built the front end of the platform's pioneering AI features." },
      { tr: "Reklam vitrini sitesini tek başıma full stack kurdum: Next.js SSR ve özel Node.js backend.", en: "I built the ad showcase site solo as full stack: Next.js SSR with a custom Node.js backend." },
    ],
    groups: [
      { label: "platform", boxes: [{ slug: "kizlarsoruyor", name: "KS / GAG" }] },
      { label: "ads", boxes: [{ slug: "ks-ad-models" }, { slug: "ads", img: adImage("Samsung") }] },
    ],
  },
  {
    slug: "appcent",
    name: { tr: "Appcent", en: "Appcent" },
    role: { tr: "Lead Front-End Developer", en: "Lead Front-End Developer" },
    type: { tr: "Tam zamanlı", en: "Full-time" },
    place: { tr: "Uzaktan", en: "Remote" },
    period: { tr: "Mart 2021 – Ağustos 2023", en: "Mar 2021 – Aug 2023" },
    points: [
      { tr: "2-3 kişilik geliştirici ekibine liderlik ve mentorluk yaptım.", en: "I led and mentored 2–3 developers." },
      { tr: "Code review ve release süreçlerini yürüttüm.", en: "I ran code reviews and releases." },
      { tr: "Proje mimarisini ölçeklenebilirlik için tasarladım, müşteriyle ana temas noktası oldum.", en: "I designed the project architecture for scalability and was the main client contact." },
      { tr: "PınarOnline'ı baştan yayına kadar taşıdım ve deploy süreçlerini yönettim.", en: "I took PınarOnline from start to launch and owned its deployments." },
    ],
    groups: [{ boxes: ["pinaronline", "unishop", "beymen-admin", "lightnift"].map((slug) => ({ slug })) }],
  },
  {
    slug: "openpayd",
    name: { tr: "OpenPayd (eski adıyla Codespace)", en: "OpenPayd (formerly Codespace)" },
    role: { tr: "Full-Stack Stajyer", en: "Full-Stack Intern" },
    type: { tr: "Staj", en: "Internship" },
    place: { tr: "Şişli, İstanbul", en: "Şişli, Istanbul" },
    period: { tr: "Haziran – Ağustos 2019", en: "Jun – Aug 2019" },
    points: [
      { tr: "Gözlem ve küçük görevlerle back-end, front-end, proje yönetimi ve tasarımla tanıştım.", en: "I got exposure to back-end, front-end, project management and design through observation and small tasks." },
      { tr: "Web geliştirmenin her adımını yakından gördüm.", en: "I saw every step of web development up close." },
    ],
  },
];
