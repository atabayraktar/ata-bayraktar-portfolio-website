import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { stackGroups } from "@/content/site";
import Section from "./Section";
import Reveal from "./Reveal";

export default async function TechStack() {
  const t = await getTranslations();
  return (
    <Section id="stack" title={t("sections.stack")}>
      <Reveal className="rv flex flex-col gap-6">
        {(Object.keys(stackGroups) as (keyof typeof stackGroups)[]).map((k) => (
          <div key={k}>
            <h3 className="mono mb-2 font-semibold"><span className="text-signal" aria-hidden>&gt; </span>{t(`stack.${k}`)}</h3>
            <ul className="flex flex-wrap gap-2">
              {stackGroups[k].map((s) => (
                <li key={s.name}>
                  <span role="img" className="tile neon" tabIndex={0} aria-label={s.name} data-tip={s.name}>
                    <Image src={s.icon} alt="" width={44} height={44} unoptimized />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
