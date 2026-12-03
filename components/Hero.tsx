import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { site } from "@/content/site";
import ContactModal from "./ContactModal";
import SocialLinks from "./SocialLinks";
import { icons } from "./Icons";
import Terminal from "./Terminal";

const roles = ["Front-End Focused Full Stack Developer", "AI Pipeline Developer"];

export default async function Hero() {
  const t = await getTranslations("hero");
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <section id="top" className="shell grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-5 pb-6 pt-24 sm:flex sm:flex-row sm:flex-wrap sm:items-start sm:gap-8 sm:pt-28">
      <div className="frame rise-solid relative aspect-[4/5] w-[6.5rem] shrink-0 sm:w-[272px] lg:w-[320px]">
        <Image src="/img/portrait.webp" alt={t("portraitAlt")} fill loading="eager" fetchPriority="high" sizes="(max-width:639px) 104px, 320px" className="object-cover object-[50%_20%]" />
      </div>
      {/* phones: this column dissolves (contents) so the name block sits beside the small photo and the rest runs full width below */}
      <div className="flex min-w-0 flex-col max-sm:contents sm:w-fit sm:min-h-[340px] lg:min-h-[400px]">
        <div className="min-w-0">
        <h1 className="rise text-[1.625rem] leading-tight sm:text-[2rem]">{site.name}</h1>
        <p className="rise mt-2 flex flex-wrap gap-x-2 font-semibold max-sm:text-[0.8125rem] sm:mt-3" style={d(80)}>
          {roles.map((r, i) => <span key={r}>{r}{i < roles.length - 1 && <span className="ml-2 text-signal" aria-hidden>·</span>}</span>)}
        </p>
        <p className="rise mono mt-2 flex sm:mt-4 items-center gap-2 text-ash" style={d(120)}>
          <span className="inline-flex size-4 text-signal">{icons.pin}</span>
          <span><span className="sr-only">{t("locationLabel")}: </span>{t("location")}</span>
        </p>
        </div>
        {/* w-0 + min-w-full: the text wraps to the column width set by the title/roles line instead of widening it */}
        <div className="rise flex flex-col gap-2 text-[0.78rem] max-sm:col-span-2 sm:mt-6 leading-relaxed text-ash sm:w-0 sm:min-w-full" style={d(160)}>
          <p>{t("info1")}</p>
          <p>{t("info2")}</p>
        </div>
        <div className="rise flex flex-wrap items-center gap-3 max-sm:col-span-2 sm:mt-auto sm:pt-6" style={d(240)}>
          <SocialLinks className="contents" />
          <ContactModal />
        </div>
      </div>
      {/* sits right of the text when there is room (>= 340px), otherwise wraps to a full-width row under the hero */}
      <Terminal className="rise h-[360px] max-sm:col-span-2 min-w-0 grow basis-[340px] sm:h-[400px]" />
    </section>
  );
}
