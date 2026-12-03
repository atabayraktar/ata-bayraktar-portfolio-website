import type { L10n } from "./site";

export const education = {
  school: { tr: "Yaşar Üniversitesi", en: "Yaşar University" } as L10n,
  degree: { tr: "Bilgisayar Mühendisliği", en: "Computer Engineering" } as L10n,
  years: "2016 – 2020",
};

export const certificates: { code: string; year: string; title: L10n }[] = [
  {
    code: "27001",
    year: "2026",
    title: {
      tr: "Bilgi güvenliği yönetimi: temel gereklilikler, uygulama ve dokümantasyon, iç denetim",
      en: "Information security management: requirements, implementation and documentation, internal audit",
    },
  },
  {
    code: "27701",
    year: "2026",
    title: { tr: "KVKK/GDPR uyumlu gizlilik bilgi yönetim sistemi (PIMS)", en: "KVKK/GDPR compliant privacy information management (PIMS)" },
  },
];

export const languages: L10n[] = [
  { tr: "Türkçe", en: "Turkish" },
  { tr: "İngilizce", en: "English" },
  { tr: "Almanca", en: "German" },
];
