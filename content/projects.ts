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
  /** Overview of the project; the technical bullets live in project-did.ts. */
  detail?: L10n;
  /** false = no real screenshot, card shows a generated tile instead. */
  shot?: false;
  /** Logo shown on a neutral tile instead of a screenshot. */
  logo?: string;
  /** Other screenshot sets (public/projects/<name>-desktop|mobile.webp) added to the gallery. */
  also?: string[];
};

const FL: L10n = { tr: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" };
const FE: L10n = { tr: "Front-End Developer", en: "Front-End Developer" };
const LEAD: L10n = { tr: "Lead Front-End Developer", en: "Lead Front-End Developer" };
const f = (slug: string, name: string, stack: string[], note?: L10n, extra: Partial<Project> = {}): Project => ({ slug, name, url: `#${slug}`, kind: "freelance", status: "live", stack, role: FL, period: "2026", note, ...extra });

export const projects: Project[] = [
  { slug: "kizlarsoruyor", name: "KızlarSoruyor / GirlsAskGuys", url: "https://kizlarsoruyor.com", kind: "corporate", status: "live", at: "KızlarSoruyor", role: FE, period: "Sep 2024 – Feb 2026", stack: ["ASP.NET MVC", "JavaScript", "TypeScript", "Sass"], also: ["girlsaskguys"],
    note: { tr: "Soru-cevap platformu ve uluslararası kardeş sitesi.", en: "The Q&A platform and its international sister site." },
    detail: { tr: "KızlarSoruyor ve uluslararası kardeş sitesi GirlsAskGuys'ın front-end ekibindeydim. Her gün kullanılan bir ürünün arayüzünde tasarım, ürün ve back-end ekipleriyle birlikte çalıştım.", en: "I was on the front-end team of KızlarSoruyor and its international sister site GirlsAskGuys, working with design, product and back-end on a product people use every day." } },
  { slug: "ks-ad-models", name: "KS Ad Models Website", url: "https://reklam.kizlarsoruyor.com/", kind: "corporate", status: "live", at: "KızlarSoruyor", role: FE, period: "Sep 2024 – Feb 2026", stack: ["TypeScript", "Next.js", "Node.js", "Redux"],
    note: { tr: "AI quizleri, bigscreen ve sliderları sergileyen reklam vitrini.", en: "Ad showcase for AI quizzes, bigscreens and sliders." },
    detail: { tr: "KızlarSoruyor'un reklam modellerini ve markalarla yaptığı kampanyaları tek yerde toplayan vitrin sitesi. Markalar ve iş ortakları AI quizlerden bigscreen ve sliderlara kadar her formatı canlı örnekleriyle inceleyebiliyor.", en: "A showcase that brings KızlarSoruyor's ad models and brand campaigns together in one place. Brands and partners can browse every format, from AI quizzes to bigscreens and sliders, with live examples." } },
  { slug: "ads", name: "Ads", url: "https://reklam.kizlarsoruyor.com/", kind: "corporate", status: "live", at: "KızlarSoruyor", role: FE, period: "Sep 2024 – Feb 2026", stack: ["JavaScript", "jQuery", "TypeScript", "Sass"], shot: false,
    note: { tr: "14 marka için interaktif reklam modelleri.", en: "Interactive ad models for 14 brands." },
    detail: { tr: "KızlarSoruyor'da yayınlanan interaktif reklamlar. Uzun süredir çalışan modelleri devraldım, geliştirdim ve Koton, Samsung, Pandora, Arçelik gibi 14 marka için yenilerini kodladım.", en: "Interactive ads running on KızlarSoruyor. I took over and extended the long-standing models and coded new ones for 14 brands including Koton, Samsung, Pandora and Arçelik." } },
  { slug: "pinaronline", name: "PınarOnline", url: "https://pinaronline.com", kind: "corporate", status: "live", at: "Appcent", role: LEAD, period: "Mar 2021 – Aug 2023", stack: ["Next.js", "Redux", "AWS"],
    note: { tr: "Pınar'ın online mağazası; ekip lideri olarak baştan sona.", en: "Pınar's online store, end to end as team lead." },
    detail: { tr: "Pınar'ın online alışveriş sitesi. Appcent'te 1 yıldan fazla ekip lideri olarak front-end'i ilk satırdan yayına kadar taşıdım.", en: "Pınar's online shopping site. At Appcent I led the front end for over a year, from the first line of code to launch." } },
  { slug: "unishop", name: "Unishop", url: "https://unishopturkiye.com", kind: "corporate", status: "live", at: "Appcent", role: LEAD, period: "Mar 2021 – Aug 2023", stack: ["TypeScript", "Next.js", "Redux"],
    note: { tr: "Unilever e-ticaret platformu.", en: "Unilever e-commerce platform." },
    detail: { tr: "Unilever'in Türkiye e-ticaret platformu. 3-4 ay boyunca front-end tarafında çalıştım.", en: "Unilever's e-commerce platform in Turkey. I worked on the front end for 3–4 months." } },
  { slug: "beymen-admin", name: "Beymen Admin Panels", url: "", kind: "corporate", status: "live", at: "Appcent", role: LEAD, period: "Mar 2021 – Aug 2023", stack: ["TypeScript", "React", "RTK"], shot: false, logo: "/img/beymen-logo.png",
    note: { tr: "Satıcı ve yönetim panelleri; mimariyi tasarladım.", en: "Merchant and admin panels; I designed the architecture." },
    detail: { tr: "Beymen'in satıcı ve yönetim panelleri. 7-8 ay boyunca lead front-end olarak çalıştım.", en: "Beymen's merchant and admin panels. I was lead front-end for 7–8 months." } },
  { slug: "lightnift", name: "Lightnift", url: "https://lightnift.com", kind: "corporate", status: "live", at: "Appcent", role: LEAD, period: "Mar 2021 – Aug 2023", stack: ["Next.js", "RTK", "Sass"],
    note: { tr: "NFT market analitiği, gerçek zamanlı veri gösteren SPA.", en: "NFT market analytics, a single-page app showing real-time data." },
    detail: { tr: "NFT koleksiyonlarını gerçek zamanlı veriyle keşfetmeyi sağlayan bir analitik uygulaması. 2 ayda geliştirdim.", en: "An analytics app for exploring NFT collections with real-time data, built in 2 months." } },

  { ...f("vision-detail", "Vision Detail", ["JavaScript", "Next.js", "Firebase"], { tr: "ChemicalWorkz TR distribütörü için ürün kataloğu.", en: "Product catalogue for the ChemicalWorkz TR distributor." }, { detail: { tr: "Liquid-glass arayüz, filtrelenebilir ürünler, WhatsApp siparişi; Firebase'de statik site.", en: "Liquid-glass UI, filterable products, WhatsApp orders; static site on Firebase." } }), url: "https://visiondetail.com.tr" },
  { ...f("nip-mimarlik", "nip Mimarlık", ["JavaScript", "Next.js", "Firebase"], { tr: "Mimarlık stüdyosu sitesi, görsel odaklı.", en: "Architecture studio site, image-focused." }, { detail: { tr: "Firebase üzerinde özel alan adıyla yayında; marka rehberiyle.", en: "Live on Firebase with a custom domain; built with brand guidelines." } }), url: "https://nipmimarlik.com" },
  { ...f("sienna-art-studio", "Sienna Art Studio", ["Shopify", "Liquid", "Next.js", "Node.js"], { tr: "Shopify tema geliştirme; ürün ve stok yönetimi için admin panel.", en: "Shopify theme development and an admin panel for products and stock." }, { detail: { tr: "Sienna Art Studio'nun Shopify mağazası için temayı geliştirdim ve ürünleri, stoku tek yerden yönetmeyi sağlayan ayrı bir admin panel kurdum.", en: "I developed the theme for Sienna Art Studio's Shopify store and built a separate admin panel for managing products and stock in one place." } }), url: "https://siennaartstudio.shop" },
  { ...f("k2-legal", "K2 Hukuk", ["JavaScript", "Next.js", "Firebase"], { tr: "Hukuk bürosu sitesi, alan adı ve kurumsal e-posta kurulumu.", en: "Law firm site, domain and company e-mail setup." }), url: "https://k2hukuk.com" },
  { ...f("dentilion", "Dentilion", ["TypeScript", "Next.js", "Tailwind CSS", "Firebase"], { tr: "Çanakkale'de diş kliniği; eski WordPress sitesini baştan yeniledim.", en: "Dental clinic in Çanakkale; I rebuilt their old WordPress site from scratch." }, { detail: { tr: "Dentilion'un eski WordPress sitesini yeni tasarım ve altyapıyla baştan kurdum, hostingi taşıdım. Türkçe, İngilizce ve Almanca; açık/koyu tema, randevu modalı ve gerçek hasta fotoğraflarıyla önce/sonra galerisi.", en: "I rebuilt Dentilion's old WordPress site from scratch with a new design and stack, and moved the hosting. Turkish, English and German; light and dark theme, a booking modal and a before/after gallery with real patient photos." } }), url: "https://canakkaledis.net" },
  { ...f("gizem-sinmaz", "Psikolog Gizem Sınmaz", ["JavaScript", "Next.js"], { tr: "Klinik psikolog sitesi, yerel SEO, WhatsApp ön görüşme formu.", en: "Clinical psychologist site, local SEO, WhatsApp pre-consultation form." }), url: "https://pskgizemsinmaz.com" },
  { ...f("postacilar-yapi", "Postacılar Yapı", ["JavaScript", "Next.js", "Firebase"], { tr: "İnşaat firması, konut projeleri vitrini.", en: "Construction company, residential projects showcase." }), url: "https://postacilaryapi.com" },
  { ...f("ekin-nohutcu", "Ekin Nohutçu", ["JavaScript", "Next.js", "Firebase"], { tr: "Oyun geliştirici ve proje yöneticisi için kod editörü estetiğinde portföy.", en: "Code-editor style portfolio for a game developer and project manager." }, { detail: { tr: "Ekin'in Unity oyunlarını ve projelerini sergileyen kişisel portföy sitesi: kod editörünü andıran monospace bir arayüz, platform etiketli proje kartları ve hakkımda sayfası.", en: "A personal portfolio showing Ekin's Unity games and projects: a monospace, code-editor style interface, project cards tagged by platform, and an about page." } }), url: "https://ekinnohutcu.com" },
  { ...f("rightsoft", "Rightsoft", ["JavaScript", "Next.js (SSR)", "Framer Motion"], { tr: "Birleşik Krallık yazılım şirketi; sitenin önceki versiyonu.", en: "UK software company; the previous version of their site." }, { detail: { tr: "Rightsoft'un kurumsal sitesinin önceki versiyonunu 2 ayda geliştirdim. Site sonradan yenilendi; bugün yayında olan versiyon benim işim değil.", en: "I built the previous version of Rightsoft's company site in 2 months. The site has since been redesigned; the version live today is not my work." } }), shot: false, logo: "/img/rightsoft-logo.svg", period: "2 months" },
  { ...f("soft-tension-lab", "Soft Tension Lab", ["JavaScript", "Next.js", "Firebase"]), url: "https://softtensionlab.com/", status: "in-progress" },
];
