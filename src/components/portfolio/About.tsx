import { about } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Trajetória, interesses e características pessoais. */
export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="01" label="Sobre" title="Do código ao chão de fábrica" />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120} className="space-y-8">
          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Áreas de interseção</h3>
            <ul className="mt-4 space-y-2">
              {about.intersections.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <span className="size-1.5 rounded-full bg-primary" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Como trabalho</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.traits.map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
