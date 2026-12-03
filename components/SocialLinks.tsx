import { getLocale, getTranslations } from "next-intl/server";
import { site } from "@/content/site";
import { icons } from "./Icons";

export default async function SocialLinks({ up, className = "flex flex-wrap items-center gap-2" }: { up?: boolean; className?: string }) {
  const t = await getTranslations("hero");
  const locale = (await getLocale()) as "tr" | "en";
  const links = [
    { href: site.cv[locale], label: t("cv"), icon: icons.file, ext: true },
    { href: site.github, label: t("github"), icon: icons.github, ext: true },
    { href: site.linkedin, label: t("linkedin"), icon: icons.linkedin, ext: true },
    { href: `mailto:${site.email}`, label: t("email"), icon: icons.mail, ext: true },
  ];
  return (
    <div className={className}>
      {links.map((l) => (
        <a key={l.label} href={l.href} aria-label={l.label} data-tip={l.label} data-up={up ? "" : undefined} className="icon-btn neon" {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.icon}</a>
      ))}
    </div>
  );
}
