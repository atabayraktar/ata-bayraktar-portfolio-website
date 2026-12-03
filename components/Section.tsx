import Reveal from "./Reveal";

export default function Section({ id, title, quiet, children }: { id: string; title: string; quiet?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className="section shell scroll-mt-12">
      <Reveal as="h2" className={quiet ? "sr-only" : "rv mb-3 text-[1rem]"}>
        <span className="text-signal" aria-hidden>&gt; </span>{title}
      </Reveal>
      {children}
    </section>
  );
}
