import { skillGroups } from "@/data/portfolio";
import { usePointerTilt } from "@/hooks/use-pointer-tilt";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Competências técnicas agrupadas por área. */
export function Skills() {
  return (
    <section id="competencias" className="border-y border-border bg-blueprint">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading index="04" label="Competências" title="Ferramentas por área" />
        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 80}>
              <SkillCard title={g.title} items={g.items} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ title, items }: { title: string; items: string[] }) {
  const tilt = usePointerTilt(2);
  return (
    <div {...tilt} className="tilt-card relative h-full rounded-xl border border-border bg-card p-6 hover:border-primary/40">
      <h3 className="font-display text-base font-semibold text-foreground">{title}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((s) => (
          <li
            key={s}
            className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
