import { experiences } from "@/data/portfolio";
import { useTimelineProgress } from "@/hooks/use-timeline-progress";
import { SectionHeading } from "./SectionHeading";

/** Linha do tempo de experiências; a linha dourada é preenchida conforme a rolagem. */
export function Experience() {
  const timelineRef = useTimelineProgress<HTMLOListElement>();
  return (
    <section id="experiencia" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="03" label="Experiência" title="Trajetória" />
      <ol ref={timelineRef} className="relative">
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-border" />
        <span aria-hidden="true" className="timeline-fill absolute top-0 bottom-0 left-0 w-px bg-primary" />
        {experiences.map((exp) => (
          <li key={exp.title} className="relative pb-12 pl-8 last:pb-0">
            <span className="timeline-dot absolute top-1.5 -left-[4.5px] size-2.5 rounded-full border border-primary bg-background" />
            {/* O conteúdo entra quando a linha dourada alcança o marcador (data-reached) */}
            <div className="timeline-content">
              <div className="group rounded-lg p-1 transition-colors">
                <p className="timeline-date font-mono text-xs text-muted-foreground">{exp.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                  {exp.title} <span className="font-normal text-primary/80">· {exp.org}</span>
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{exp.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {exp.points.map((pt) => (
                    <li key={pt} className="rounded border border-border px-2.5 py-1 text-xs text-foreground/80">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
