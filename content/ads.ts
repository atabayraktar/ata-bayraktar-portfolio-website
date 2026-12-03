import type { L10n } from "./site";

const d = (id: string) => `https://drive.google.com/file/d/${id}/view`;
const b = (tr: string, en: string): L10n => ({ tr, en });

export type AdBrand = { name: string; format: string; demo: string; text: L10n };

/** Ad models built at KızlarSoruyor (texts from the LinkedIn project media); demo = Google Drive preview. */
export const adBrands: AdBrand[] = [
  { name: "Koton", format: "Smart Page", demo: d("1YVSEUXMYTGOtT9ksrpU6Wj3XQDbchJX-"),
    text: b("Koton'un yeni koleksiyonunu tanıtan Smart Page'i geliştirdim. Kullanıcılar ideal kombinlerini #BundanBöyleBenBöyle etiketiyle paylaştı, yanıtlar özel marka sayfasında toplandı. Gönderim akışını ve sayfa geçişlerini Koton'un kimliğiyle tutarlı ve akıcı tuttum.",
      "I built a Smart Page introducing Koton's new collection. Users shared their ideal outfit under #BundanBöyleBenBöyle, with responses collected on a custom brand page. I kept the submission flow and page transitions smooth and consistent with Koton's identity.") },
  { name: "Duru", format: "Sence", demo: d("1wHcr7PV0pjsCfBtxKn_U9102ujzk8v8H"),
    text: b("Kullanıcılara duş rutinlerine en uygun Duru Hydropure sabununu bulduran interaktif bir quiz geliştirdim: çok adımlı soru akışı ve kişiye özel sonuç ekranı, Duru'nun marka kimliğiyle uyumlu.",
      "I built an interactive quiz that matched users to the right Duru Hydropure soap for their shower routine: a clean multi-step question flow and a personalised result screen in line with Duru's brand identity.") },
  { name: "Banvit", format: "AI Richmedia", demo: d("1_STJv10ZZVNO0avFR5mQBOMNgrvXpV0m"),
    text: b("Banvit için özel eğitilmiş AI karakteri \"Lezzet Perisi\" ile kişiye özel yılbaşı sofrası deneyiminin front-end'ini yönettim. Banvit ürünleriyle kişisel tarif önerileri ve menü fikirleri sundu.",
      "I led the front end of Banvit's AI Rich Media campaign: a personalised New Year's dinner with \"Lezzet Perisi\", an AI character trained for Banvit, serving tailored recipes and menu ideas built on Banvit products.") },
  { name: "Amazon", format: "Prime Smart Page", demo: d("1fzSLp-43c4cNCLJ3yRsFJQ8ccU_EYu1z"),
    text: b("Amazon Prime'da yayınlanan \"39 Derecede Aşk\" filmi için Smart Page geliştirdim. Kullanıcılar İzmir çağrışımlarını #39DerecedeAşk etiketiyle paylaştı; canlı kullanıcı girdisini sorunsuz işleyen akıcı, responsive bir sayfa kurdum.",
      "I built a Smart Page for the film \"39 Derecede Aşk\" on Amazon Prime. Users shared their İzmir associations under #39DerecedeAşk; I built a smooth, responsive layout that handled live user input cleanly.") },
  { name: "Pandora", format: "Bana Sor", demo: d("1OPVowHvtOIVM_crlQtP54OYILSj1sK5u"),
    text: b("Pandora'nın Sevgililer Günü kampanyası için AI destekli hediye asistanı geliştirdim. Ana sayfa ve içerik sayfalarına yerleşen interaktif AI bileşenleriyle kullanıcılar asistanla sohbet edip kişiye özel takı önerileri aldı.",
      "I built an AI gift assistant for Pandora's Valentine's Day campaign. Interactive AI components on the homepage and content pages let users chat with the assistant and get personalised jewellery picks.") },
  { name: "Samsung", format: "Slide Page", demo: d("1g5j60UjoWoCsdGtI8i_0IX3GCxt__UmC"),
    text: b("Samsung Galaxy AI serisini tanıtan Slide Page geliştirdim: ürünler arasında akıcı animasyonlu kaydırma, ilk kaydırmadan sonuncuya kadar cilalı bir deneyim.",
      "I built a Slide Page showcasing the Samsung Galaxy AI series: swiping through Galaxy products with smooth animations, polished from the first swipe to the last.") },
  { name: "Lenovo", format: "Yoga AI Richmedia", demo: d("12dFbISLhwHd3zVcrbguX0YFL59DYdEqg"),
    text: b("Lenovo Yoga'nın AI Rich Media'sının front-end'ini yönettim. Kullanıcılar kişilik testiyle kendi \"Aura Rengi\"ni keşfetti; AI yanıtları analiz edip Copilot+ PC'ye bağlı benzersiz bir kimlik üretti.",
      "I led the front end of Lenovo Yoga's AI Rich Media. Users discovered their \"Aura Colour\" through a personality quiz, with AI generating a unique identity tied to Copilot+ PC in real time.") },
  { name: "Opet", format: "AI Richmedia", demo: d("1fmY9umbwrvewgBpWE34bqfAZCWqO8h2E"),
    text: b("Opet'in AI Rich Media kampanyasının front-end'ini yönettim: kullanıcılara davranışlarına göre kişisel ipuçları veren, akıcı animasyonlu interaktif bir quiz.",
      "I led the front end of Opet's AI Rich Media campaign: an interactive quiz with smooth animations that gave users personalised, behaviour-based tips.") },
  { name: "Flormar", format: "AI Persona Match", demo: d("1SX1wEeHyYlVYiHq5bN4TqQ64DQMQcddi"),
    text: b("Flormar'ın AI personası \"Livia\"nın front-end'ini geliştirdim: 100 hedefli soruda devreye giren, Flormar'ın marka tonunda yanıt veren gerçek zamanlı sohbet arayüzü ve markalı profil sayfası.",
      "I built the front end of Flormar's AI persona \"Livia\": a real-time chat that kicked in across 100 targeted questions, answered in Flormar's brand tone and lived on a branded profile page.") },
  { name: "Emotion", format: "Bigscreen", demo: d("1UAxv5BL024hYqap-hJ30AtNjcjwRqxor"),
    text: b("Emotion'ın #ZararıYok kampanyası için tam ekran takeover geliştirdim: açılışta tüm ekranı kaplayan, merkezinde kampanya videosu olan reklam; autoplay ve video entegrasyonu her ekran boyutunda sağlam.",
      "I built a full-screen takeover for Emotion's #ZararıYok campaign: the ad covers the whole viewport on load with the campaign video at its core, with autoplay and video holding up on every screen size.") },
  { name: "Arçelik", format: "AI Quiz", demo: d("1o45c6DJuqLqX_NAG0bnSa5j3K94YKZqh"),
    text: b("Kullanıcılara ideal Arçelik çamaşır makinesini bulduran AI destekli quiz geliştirdim: yanıtları AI'a besleyen çok adımlı akış ve markalı görseller ile satın alma linkleri içeren kişisel sonuç ekranı.",
      "I built an AI quiz that helped users find their ideal Arçelik washing machine: a multi-step flow feeding answers to the AI and a personalised result screen with branded visuals and purchase links.") },
  { name: "Karaca", format: "Fullslider", demo: d("1PLkag5gT1jLKxytmcGI0FZplUju5WIu1"),
    text: b("Karaca'nın ev ve sofra koleksiyonlarını kategoriler halinde sergileyen tam genişlik slider geliştirdim; akıcı geçişler ve her ürün kartında tek tıkla Karaca'ya yönlendirme.",
      "I built a full-width slider showcasing Karaca's home and tableware collections across categories, with smooth transitions and a one-click redirect to Karaca on every product card.") },
  { name: "Philips", format: "Video Zoom", demo: d("1FBfOlySYhIQf9_nUI2M8cRcL3n8bPJ9h"),
    text: b("Philips için sayfaya girişte ürün videosunun tam ekrana büyüdüğü Video Zoom deneyimi geliştirdim; zoom zamanlamasını ve scroll tetiklemesini doğal hissettirecek şekilde ayarladım.",
      "I built a Video Zoom for Philips where the product video scales up to fullscreen as users land on the page, tuning the zoom timing and scroll trigger so it felt natural, not jarring.") },
  { name: "Penti", format: "AI Richmedia", demo: d("1ry8oQZRJ2v4PAPZfumLvdck8tW2i80zV"),
    text: b("Penti'nin AI Rich Media aktivasyonunun front-end'ini geliştirdim: AI, tercihleri ve günlük alışkanlıkları analiz edip kullanıcıyı \"Konfor İkizi\" personasıyla eşleştirdi.",
      "I built the front end of Penti's AI Rich Media activation: the AI read users' preferences and daily habits and matched them with their \"Comfort Twin\" persona.") },
];

export const adShowcaseUrl = "https://reklam.kizlarsoruyor.com/";

/** Frame grab of each demo, fetched by scripts/fetch-ad-thumbs.mjs. */
export const adImage = (name: string) =>
  `/ads/${name.toLocaleLowerCase("tr").normalize("NFD").replace(/[^a-z]/g, "")}.webp`;
