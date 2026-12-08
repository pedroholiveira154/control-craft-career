import { skillGroups } from "@/data/portfolio";
import { usePointerTilt } from "@/hooks/use-pointer-tilt";
import { Reveal, stagger } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Competências técnicas agrupadas por área. */
export function Skills() {
  return (
    <section id="competencias" className="border-y border-border bg-blueprint">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading index="04" label="Competências" title="Ferramentas por área" />
        <Reveal group className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <div key={g.title} className="reveal-item" style={stagger(i)}>
              <SkillCard index={i} title={g.title} items={g.items} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function SkillCard({ index, title, items }: { index: number; title: string; items: string[] }) {
  const tilt = usePointerTilt(2);
  return (
    <div
      {...tilt}
      data-touch-focus
      className="tilt-card group relative h-full overflow-hidden rounded-xl border border-border bg-card p-6 hover:border-primary/40"
    >
      {/* Filete dourado no topo que se acende no hover */}
      <span aria-hidden="true" className="card-topline" />
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-base font-semibold text-foreground">{title}</h3>
        <span className="font-mono text-[11px] text-muted-foreground">
          {String(index + 1).padStart(2, "0")} · {items.length}
        </span>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((s) => (
          <li
            key={s}
            className="rounded-md border border-transparent bg-muted px-2.5 py-1 text-xs text-muted-foreground transition-colors duration-200 hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
