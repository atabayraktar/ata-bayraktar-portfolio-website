import type { L10n } from "./site";

/** "What I did" bullets per project slug (cv-notes.md, linkedin-notes.md). Always first person. */
const b = (tr: string, en: string): L10n => ({ tr, en });
const FL = [b("Gereksinimleri, tasarımı, geliştirmeyi ve SEO'yu üstlendim.", "I handled requirements, design, development and SEO."), b("Alan adı, hosting ve yayına almayı yönettim.", "I set up the domain and hosting and deployed it.")];

export const projectDid: Record<string, L10n[]> = {
  kizlarsoruyor: [b("Tasarım, ürün ve back-end ekipleriyle yeni özellikler geliştirdim.", "I built new features with the design, product and back-end teams."), b("Eskimiş bölümleri modernleştirdim; kullanılabilirlik ve performansı iyileştirdim.", "I modernised outdated sections and improved usability and performance."), b("Platformun öncü AI özelliklerinin front-end'ini yaptım.", "I built the front end of the platform's pioneering AI features.")],
  "ks-ad-models": [b("Tek başıma full stack kurdum: Next.js SSR ve özel Node.js backend.", "I built it solo as full stack: Next.js SSR with a custom Node.js backend."), b("Tüm reklam modellerini ve kampanyaları tek bir vitrinde topladım: AI quizler, bigscreen'ler, sliderlar.", "I brought every ad model and campaign into one showcase: AI quizzes, bigscreens, sliders."), b("Markaların ve iş ortaklarının yapılan işleri detaylı incelemesini sağladım.", "I gave brands and partners a clean, detailed overview of the delivered work.")],
  ads: [b("Uzun süredir çalışan reklam modellerini devraldım ve genişlettim.", "I took over and extended long-standing ad models."), b("14 marka için yeni interaktif modeller geliştirdim.", "I built new interactive models for 14 brands."), b("Saf JS/jQuery ve TypeScript ile, Figma tasarımlarından çalıştım.", "I worked in plain JS/jQuery and TypeScript, from Figma designs.")],
  pinaronline: [b("Lead front-end olarak projeyi başlangıçtan yayına taşıdım.", "I led the front end from start to launch."), b("Tüm sayfaları geliştirdim.", "I built every page."), b("AWS üzerinde deploy süreçlerini yönettim.", "I owned the deployments on AWS.")],
  unishop: [b("Ana sayfa, profil ve destek sayfalarını geliştirdim.", "I built the home, profile and support pages."), b("Unilever e-ticaret platformunda 3-4 ay çalıştım.", "I worked 3–4 months on the Unilever e-commerce platform.")],
  "beymen-admin": [b("Satıcı ve yönetim panellerini geliştirdim.", "I built the merchant and admin panels."), b("Mimariyi tasarladım, iteratif geliştirmeyi yürüttüm.", "I designed the architecture and ran iterative development.")],
  lightnift: [b("NFT koleksiyonlarını keşfetmek için dinamik bir SPA kurdum.", "I built a dynamic SPA for exploring NFT collections."), b("Gerçek zamanlı veriyi entegre ettim.", "I integrated real-time data.")],
  "gizem-sinmaz": [...FL, b("Yerel SEO ve WhatsApp ön görüşme formu kurdum.", "I set up local SEO and a WhatsApp pre-consultation form.")],
  "vision-detail": [...FL, b("Liquid-glass arayüz, filtrelenebilir ürünler ve WhatsApp siparişi geliştirdim.", "I built a liquid-glass UI, filterable products and WhatsApp orders."), b("Marka rehberiyle Firebase'de statik site olarak yayınladım.", "I followed the brand guidelines and shipped it as a static site on Firebase.")],
  "nip-mimarlik": [...FL, b("Görsel odaklı tasarımı marka rehberi ve özel alan adıyla kurdum.", "I built an image-focused design with brand guidelines and a custom domain.")],
  "k2-legal": [...FL, b("Alan adı ve kurumsal e-posta kurulumunu yaptım.", "I set up the domain and company e-mail.")],
  "sienna-art-studio": [b("Shopify temasını yeniledim.", "I redesigned the Shopify theme."), b("Toplu ürün yükleme için yönetim paneli yaptım.", "I built an admin panel for bulk uploads.")],
  "postacilar-yapi": [...FL, b("Konut projeleri vitrinini kurdum.", "I built the residential projects showcase.")],
  "ekin-nohutcu": [...FL, b("Oyun geliştirici ve PM için portföy kurdum.", "I built a portfolio for a game developer and PM.")],
  rightsoft: [b("Birleşik Krallık yazılım şirketinin sitesini 2 ayda kurdum.", "I built a UK software company's site in 2 months."), b("Locomotive scroll ve animasyon efektlerini geliştirdim.", "I built the locomotive scroll and animation effects.")],
  "soft-tension-lab": [...FL],
  dentilion: [...FL, b("Randevu talep akışını kurdum.", "I built the appointment request flow.")],
};
