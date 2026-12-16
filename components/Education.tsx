import { getLocale, getTranslations } from "next-intl/server";
import Section from "./Section";
import Reveal from "./Reveal";

const modules = {
  tr: ["27001 Temel Gereklilikler: maddeler, Annex A, risk değerlendirme ve işleme", "27001 Uygulama ve Dokümantasyon", "27001 İç Denetim", "27701 Gizlilik Bilgi Yönetim Sistemi (KVKK/GDPR)"],
  en: ["27001 Core Requirements: clauses, Annex A, risk assessment and treatment", "27001 Implementation and Documentation", "27001 Internal Audit", "27701 Privacy Information Management System (KVKK/GDPR)"],
};

export default async function Education() {
  const t = await getTranslations();
  const l = (await getLocale()) as "tr" | "en";
  const h = (s: string) => <h3 className="mb-4 text-[1rem]"><span className="text-signal" aria-hidden>&gt; </span>{s}</h3>;
  return (
    <Section id="education" title={t("sections.education")} quiet>
      <Reveal className="rv grid gap-x-16 gap-y-12 md:grid-cols-2">
        <div>
          {h(t("sections.education"))}
          <p className="font-semibold">{t("education.at")}</p>
          <p>{t("education.degree")}</p>
          <p className="text-ash">{t("education.years")}</p>
          <p className="mt-3 max-w-[56ch] text-ash">{t("education.courses")}</p>
        </div>
        <div>
          {h(t("sections.certificates"))}
          <p className="font-semibold">{t("education.cert")} <span className="font-normal text-ash">— {t("education.certTitle")}</span></p>
          <p className="text-ash">{t("education.certMeta")}</p>
          <ul className="mono mt-3 flex flex-col gap-1.5 text-ash">
            {modules[l].map((m) => <li key={m} className="pl-[2ch] -indent-[2ch]"><span className="text-signal" aria-hidden>- </span>{m}</li>)}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
