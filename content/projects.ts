type L10n = { tr: string; en: string };

export type Project = {
  slug: string;
  name: string;
  url: string;
  kind: "freelance" | "corporate";
  status: "live" | "in-progress";
  stack: string[];
  /** Corporate work: the employer it was built at. */
  at?: string;
  role: L10n;
  period: string;
  note?: L10n;
  detail?: L10n;
  /** false = no real screenshot, card shows a generated tile instead. */
  shot?: false;
  /** Logo shown on a neutral tile instead of a screenshot. */
  logo?: string;
};

const FL: L10n = { tr: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" };
const FE: L10n = { tr: "Front-End Developer", en: "Front-End Developer" };
const LEAD: L10n = { tr: "Lead Front-End Developer", en: "Lead Front-End Developer" };
const f = (slug: string, name: string, stack: string[], note?: L10n, extra: Partial<Project> = {}): Project => ({ slug, name, url: `#${slug}`, kind: "freelance", status: "live", stack, role: FL, period: "2026", note, ...extra });

export const projects: Project[] = [
  { slug: "kizlarsoruyor", name: "KızlarSoruyor / GirlsAskGuys", url: "https://kizlarsoruyor.com", kind: "corporate", status: "live", at: "KızlarSoruyor", role: FE, period: "Sep 2024 – Feb 2026", stack: ["ASP.NET MVC", "JavaScript", "Sass"],
    note: { tr: "Platform ve uluslararası kardeş sitesi.", en: "The platform and its international sister site." },
    detail: { tr: "Tasarım, ürün ve back-end ekipleriyle yeni özellikler geliştirdim, eskimiş bölümleri modernleştirdim, kullanılabilirlik ve performansı iyileştirdim; platformun öncü AI özelliklerinin front-end'ini yaptım.", en: "I built new features with design, product and back-end teams, modernised outdated sections, improved usability and performance, and built the front end of the platform's pioneering AI features." } },
  { slug: "ks-ad-models", name: "KS Ad Models Website", url: "https://reklam.kizlarsoruyor.com/", kind: "corporate", status: "live", at: "KızlarSoruyor", role: FE, period: "Sep 2024 – Feb 2026", stack: ["TypeScript", "Next.js", "Redux"],
    note: { tr: "AI quizleri, bigscreen ve sliderları sergileyen reklam vitrini.", en: "Ad showcase for AI quizzes, bigscreens and sliders." },
    detail: { tr: "Tüm reklam modellerini ve kampanyaları tek yerde toplayan vitrin sitesini tek başıma full stack kurdum: Next.js SSR ve özel Node.js backend. AI quizlerden bigscreen ve sliderlara kadar her işi markalara detaylı ve temiz şekilde sunuyor.", en: "I built the campaign showcase site solo as full stack: Next.js SSR with a custom Node.js backend. It brings every ad model and campaign together, from AI quizzes to bigscreens and sliders, giving brands a clean, detailed overview of the work." } },
  { slug: "ads", name: "Ads", url: "https://reklam.kizlarsoruyor.com/", kind: "corporate", status: "live", at: "KızlarSoruyor", role: FE, period: "Sep 2024 – Feb 2026", stack: ["JavaScript", "jQuery", "TypeScript", "Sass"], shot: false,
    note: { tr: "14 marka için interaktif reklam modelleri.", en: "Interactive ad models for 14 brands." },
    detail: { tr: "Uzun süredir çalışan reklam modellerini devraldım, geliştirdim ve 14 marka için yenilerini yaptım.", en: "I took over and extended long-standing ad models and built new ones for 14 brands." } },
  { slug: "pinaronline", name: "PınarOnline", url: "https://pinaronline.com", kind: "corporate", status: "live", at: "Appcent", role: LEAD, period: "Mar 2021 – Aug 2023", stack: ["Next.js", "Redux", "AWS"],
    note: { tr: "Baştan sona tüm sayfalar ve deploy, ekip lideri olarak.", en: "Every page end to end, plus deployment, as team lead." },
    detail: { tr: "1 yıldan fazla lead front-end olarak projeyi başlangıçtan yayına taşıdım, tüm sayfaları geliştirdim ve deploy süreçlerini yönettim.", en: "Lead front-end for 1+ year: I took the project from start to launch, built every page and owned the deployments." } },
  { slug: "unishop", name: "Unishop", url: "https://unishopturkiye.com", kind: "corporate", status: "live", at: "Appcent", role: LEAD, period: "Mar 2021 – Aug 2023", stack: ["TypeScript", "Next.js", "Redux"],
    note: { tr: "Unilever e-ticaret platformu.", en: "Unilever e-commerce platform." },
    detail: { tr: "3-4 ay boyunca Unilever e-ticaret platformunun ana sayfa, profil ve destek sayfalarını geliştirdim.", en: "I built the home, profile and support pages of the Unilever e-commerce platform over 3–4 months." } },
  { slug: "beymen-admin", name: "Beymen Admin Panels", url: "", kind: "corporate", status: "live", at: "Appcent", role: LEAD, period: "Mar 2021 – Aug 2023", stack: ["TypeScript", "React", "RTK"], shot: false, logo: "/img/beymen-logo.png",
    note: { tr: "Satıcı ve yönetim panelleri; mimariyi tasarladım.", en: "Merchant and admin panels; I designed the architecture." },
    detail: { tr: "7-8 ay lead front-end olarak satıcı ve yönetim panellerini iteratif geliştirdim ve mimarisini tasarladım.", en: "Lead front-end for 7–8 months: I built the merchant and admin panels iteratively and designed their architecture." } },
  { slug: "lightnift", name: "Lightnift", url: "https://lightnift.com", kind: "corporate", status: "live", at: "Appcent", role: LEAD, period: "Mar 2021 – Aug 2023", stack: ["Next.js", "RTK", "Sass"],
    note: { tr: "NFT market analitiği, gerçek zamanlı veri gösteren SPA.", en: "NFT market analytics, a single-page app showing real-time data." },
    detail: { tr: "2 ayda NFT koleksiyonlarını gerçek zamanlı veriyle keşfetmeyi sağlayan dinamik bir SPA geliştirdim.", en: "I built a dynamic SPA in 2 months for exploring NFT collections with real-time data." } },

  { ...f("gizem-sinmaz", "Psikolog Gizem Sınmaz", ["JavaScript", "Next.js"], { tr: "Klinik psikolog sitesi, yerel SEO, WhatsApp ön görüşme formu.", en: "Clinical psychologist site, local SEO, WhatsApp pre-consultation form." }), url: "https://pskgizemsinmaz.com" },
  { ...f("vision-detail", "Vision Detail", ["JavaScript", "Next.js", "Firebase"], { tr: "ChemicalWorkz TR distribütörü için ürün kataloğu.", en: "Product catalogue for the ChemicalWorkz TR distributor." }, { detail: { tr: "Liquid-glass arayüz, filtrelenebilir ürünler, WhatsApp siparişi; Firebase'de statik site.", en: "Liquid-glass UI, filterable products, WhatsApp orders; static site on Firebase." } }), url: "https://visiondetail.com.tr" },
  { ...f("nip-mimarlik", "nip Mimarlık", ["JavaScript", "Next.js", "Firebase"], { tr: "Mimarlık stüdyosu sitesi, görsel odaklı.", en: "Architecture studio site, image-focused." }, { detail: { tr: "Firebase üzerinde özel alan adıyla yayında; marka rehberiyle.", en: "Live on Firebase with a custom domain; built with brand guidelines." } }), url: "https://nipmimarlik.com" },
  { ...f("k2-legal", "K2 Hukuk", ["JavaScript", "Next.js", "Firebase"], { tr: "Hukuk bürosu sitesi, alan adı ve kurumsal e-posta kurulumu.", en: "Law firm site, domain and company e-mail setup." }), url: "https://k2hukuk.com" },
  { ...f("sienna-art-studio", "Sienna Art Studio", ["Shopify", "Liquid", "Next.js"], { tr: "Shopify tema yenileme ve toplu yükleme için yönetim paneli.", en: "Shopify theme redesign and an admin panel for bulk uploads." }), url: "https://siennaartstudio.shop" },
  { ...f("postacilar-yapi", "Postacılar Yapı", ["JavaScript", "Next.js", "Firebase"], { tr: "İnşaat firması, konut projeleri vitrini.", en: "Construction company, residential projects showcase." }), url: "https://postacilaryapi.com" },
  { ...f("ekin-nohutcu", "Ekin Nohutçu", ["JavaScript", "Next.js", "Firebase"], { tr: "Oyun geliştirici ve PM için portföy sitesi.", en: "Portfolio for a game developer & PM." }), url: "https://ekinnohutcu.com" },
  { ...f("rightsoft", "Rightsoft", ["JavaScript", "Next.js (SSR)", "Framer Motion"], { tr: "Birleşik Krallık yazılım şirketi sitesi; locomotive scroll ve animasyonlar.", en: "UK software company website; locomotive scroll and animation effects." }), url: "https://rightsoft.co.uk/", period: "2 months" },
  { ...f("soft-tension-lab", "Soft Tension Lab", ["JavaScript", "Next.js", "Firebase"]), url: "https://softtensionlab.com/", status: "in-progress" },
  { ...f("dentilion", "Dentilion", ["JavaScript", "Next.js", "Firebase"], { tr: "Diş kliniği, randevu talepleri.", en: "Dental clinic, appointment requests." }), url: "https://dentilion-web-site.web.app/", status: "in-progress" },
];
