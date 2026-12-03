import { getLocale, getTranslations } from "next-intl/server";
import { projects, type Project } from "@/content/projects";
import { projectDid } from "@/content/project-did";
import Section from "./Section";
import ProjectCards, { type Group, type Item, type Labels } from "./ProjectCards";

const byStatus = (a: Project, b: Project) => Number(a.status === "in-progress") - Number(b.status === "in-progress");

export default async function Projects() {
  const t = await getTranslations("projects");
  const s = await getTranslations("sections");
  const l = (await getLocale()) as "tr" | "en";
  const item = (p: Project): Item => ({
    slug: p.slug, name: p.name, url: p.url, wip: p.status === "in-progress", stack: p.stack, at: p.at,
    role: p.role[l], period: p.period, note: p.note?.[l] ?? (p.url.startsWith("http") ? new URL(p.url).host.replace(/^www\./, "") : ""),
    detail: p.detail?.[l], did: (projectDid[p.slug] ?? []).map((x) => x[l]), shot: p.shot !== false, logo: p.logo, also: p.also,
  });
  const groups: Group[] = [
    { key: "professional", title: s("professional"), items: projects.filter((p) => p.kind === "corporate").map(item) },
    { key: "freelance", title: s("freelance"), items: projects.filter((p) => p.kind === "freelance").sort(byStatus).map(item) },
  ];
  const keys = ["wip", "role", "period", "stack", "live", "close", "demo", "prev", "next", "brands", "adsHint", "format", "did", "client", "status", "statusLive", "zoom", "closeZoom", "gallery"] as const;
  const labels = Object.fromEntries(keys.map((k) => [k, t(k)])) as Labels;
  return (
    <Section id="projects" title={s("projects")}>
      <ProjectCards groups={groups} labels={labels} />
    </Section>
  );
}
