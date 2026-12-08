import { CheckCircle2, GraduationCap, School } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal, stagger } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Formação em linha do tempo, diferenciando formação escolar e técnica. */
export function Education() {
  return (
    <section id="formacao" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="05" label="Formação" title="Formação acadêmica" />
      <Reveal group>
        <ol className="relative grid gap-6 md:grid-cols-2">
          {/* Linha horizontal (telas maiores): trilho discreto e preenchimento dourado progressivo */}
          <li
            aria-hidden="true"
            className="absolute top-5 right-0 left-0 hidden h-px bg-border md:block"
          />
          <li
            aria-hidden="true"
            className="edu-line absolute top-5 right-0 left-0 hidden h-px bg-primary md:block"
          />
          {education.map((e, i) => {
            const Icon = e.kind === "Formação escolar" ? School : GraduationCap;
            return (
              <li key={e.title} className="reveal-item relative" style={stagger(i + 1)}>
                <div>
                  <div className="relative flex items-center gap-3">
                    <span className="edu-dot grid size-10 place-items-center rounded-full border border-primary/50 bg-background">
                      <Icon className="size-5 text-primary" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] text-primary">
                      {e.year}
                    </span>
                  </div>
                  <article
                    data-touch-focus
                    className="mt-5 h-full rounded-xl border border-border bg-card p-6 transition-colors transition duration-300 hover:-translate-y-1 hover:border-primary/40 data-[active=true]:-translate-y-1 data-[active=true]:border-primary/40 hover:shadow-card"
                  >
                    <p className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
                      {e.kind}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                      {e.title}
                    </h3>
                    <p className="mt-1 text-sm text-foreground/80">{e.org}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{e.detail}</p>
                    <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-primary/40 px-2.5 py-1 font-mono text-[11px] text-primary">
                      <CheckCircle2 className="size-3.5" /> Concluído em {e.year}
                    </p>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}
