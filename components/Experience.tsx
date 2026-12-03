import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { experience, type Box } from "@/content/experience";
import WipTag from "./WipTag";
import { projects } from "@/content/projects";
import Section from "./Section";
import Reveal from "./Reveal";
import ProjectLink from "./ProjectLink";

export default async function Experience() {
  const t = await getTranslations();
  const l = (await getLocale()) as "tr" | "en";

  const mini = (b: Box, i: number) => {
    const p = projects.find((x) => x.slug === b.slug);
    const name = b.name ?? p?.name ?? b.slug;
    const note = (b.note ?? p?.note)?.[l];
    const stack = (b.stack ?? p?.stack ?? []).slice(0, 4).join(" · ");
    const img = b.img ?? p?.logo ?? (p?.shot === false ? undefined : `/projects/${b.slug}-desktop.webp`);
    const logo = !b.img && !!p?.logo;
    return (
      <li key={`${b.slug}-${i}`}>
        <ProjectLink slug={b.slug} className="neon flex h-full items-center gap-3 rounded-sharp border border-line bg-raised/70 p-2">
          <span className="frame block size-14 shrink-0">
            {img
              ? <Image src={img} alt="" fill sizes="56px" className={logo ? "bg-[#f2f0ec] object-contain p-1" : "object-cover object-top"} />
              : <span className="flex size-full items-center justify-center text-signal" aria-hidden>{name.split(/[\s/]+/).map((w) => w[0]).join("").slice(0, 2)}</span>}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-semibold">{name}</span>
            {note && <span className="mono block truncate text-ash" title={note}>{note}</span>}
            {p?.status === "in-progress"
              ? <span className="flex items-center gap-2 text-[0.6875rem]"><WipTag label={t("projects.wip")} />{stack && <span className="min-w-0 truncate text-signal/80">{stack}</span>}</span>
              : stack && <span className="block truncate text-[0.6875rem] text-signal/80">{stack}</span>}
          </span>
        </ProjectLink>
      </li>
    );
  };

  return (
    <Section id="experience" title={t("sections.experience")}>
      <ol className="flex flex-col divide-y divide-line/60">
        {experience.map((c, i) => (
          <Reveal as="li" key={c.slug} delay={i * 50} className="rv grid gap-x-10 gap-y-3 py-10 first:pt-1 last:pb-0 sm:grid-cols-[19ch_minmax(0,1fr)] sm:py-14 sm:first:pt-1 sm:last:pb-0">
            <div className="text-ash">
              <p>{c.period[l]}</p>
              <p className="mono">{c.type[l]} · {c.place[l]}</p>
            </div>
            <div className="min-w-0">
              <h3>{c.role[l]} <span className="font-normal text-ash">— {c.name[l]}</span></h3>
              <ul className="mt-3 flex max-w-[84ch] flex-col gap-2 text-ash">
                {c.points.map((p) => <li key={p.en} className="pl-[2ch] -indent-[2ch]"><span className="text-signal" aria-hidden>- </span>{p[l]}</li>)}
              </ul>
              {c.groups?.map((g, gi) => (
                <div key={gi} className="mt-6">
                  {g.label && <p className="mono mb-2 font-semibold"><span className="text-signal" aria-hidden>&gt; </span>{g.label}</p>}
                  <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,14.5rem),16rem))] gap-3">
                    {g.boxes.map(mini)}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
