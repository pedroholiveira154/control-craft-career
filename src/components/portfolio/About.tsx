import { about } from "@/data/portfolio";
import { Reveal, stagger } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Trajetória e características pessoais (os interesses ficam na Apresentação). */
export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="01" label="Sobre" title={about.tagline} />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal
          group
          className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {about.paragraphs.map((p, i) => (
            <p key={p.slice(0, 20)} className="reveal-item" style={stagger(i)}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={120} className="space-y-8">
          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
              Como trabalho
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.traits.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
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
