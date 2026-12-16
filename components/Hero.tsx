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
    <section id="top" className="shell grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-6 pb-10 pt-24 sm:pt-32 fold:gap-x-8 land:flex land:flex-row land:flex-wrap land:items-start land:gap-10 lg:flex lg:flex-row lg:flex-wrap lg:items-start lg:gap-12">
      <div className="frame rise-solid relative aspect-[4/5] w-[6.5rem] shrink-0 fold:w-44 land:w-[272px] lg:w-[320px]">
        <Image src="/img/portrait.webp" alt={t("portraitAlt")} fill loading="eager" fetchPriority="high" sizes="(max-width:639px) 104px, (max-width:1023px) 272px, 320px" className="object-cover object-[50%_20%]" />
      </div>
      {/* phones and unfolded foldables (stacked layout, see the fold/land variants in globals.css): this column dissolves (contents) so the name block sits beside the small photo and the rest runs full width below */}
      <div className="contents min-w-0 flex-col land:flex land:w-fit land:min-h-[340px] lg:flex lg:w-fit lg:min-h-[400px]">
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
        <div className="rise flex flex-col gap-3 text-[0.78rem] col-span-2 leading-relaxed text-ash land:mt-8 land:w-0 land:min-w-full lg:mt-8 lg:w-0 lg:min-w-full" style={d(160)}>
          <p>{t("info1")}</p>
          <p>{t("info2")}</p>
        </div>
        <div className="rise flex flex-wrap items-center gap-3 col-span-2 land:mt-auto land:pt-8 lg:mt-auto lg:pt-8" style={d(240)}>
          <SocialLinks className="contents" />
          <ContactModal />
        </div>
      </div>
      {/* sits right of the text when there is room (>= 340px), otherwise wraps to a full-width row under the hero */}
      <Terminal className="rise h-[360px] col-span-2 min-w-0 grow basis-[340px] sm:h-[400px]" />
    </section>
  );
}
