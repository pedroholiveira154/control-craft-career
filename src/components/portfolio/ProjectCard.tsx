import { Button } from "@/components/ui/button";
import { ArrowUpRight, Trophy } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { usePointerTilt } from "@/hooks/use-pointer-tilt";

/** Card de projeto: inteiro clicável (botão), com inclinação e brilho ao passar o mouse. */
export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const tilt = usePointerTilt(4);
  return (
    <Button
      variant="ghost"
      type="button"
      onClick={onOpen}
      {...tilt}
      data-touch-focus
      className="tilt-card group min-w-0 whitespace-normal items-stretch justify-start relative flex h-full w-full flex-col rounded-xl border border-border bg-card p-7 text-left shadow-card hover:border-primary/50 focus-visible:border-primary focus-visible:outline-hidden active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-xs text-muted-foreground">P.0{index + 1}</span>
        <span className="card-arrow grid size-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors duration-300 group-hover:border-primary/60 group-hover:text-primary group-data-[active=true]:border-primary/60 group-data-[active=true]:text-primary">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <p className="mt-6 font-mono text-[11px] tracking-[0.15em] text-primary uppercase">
        {project.tag}
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold text-foreground md:text-2xl">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
      {project.highlight && (
        <p className="mt-5 inline-flex max-w-full w-fit items-center gap-2 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
          <Trophy className="size-3.5 shrink-0" /> {project.highlight}
        </p>
      )}
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {project.stack.map((s) => (
          <li
            key={s}
            className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors duration-300 group-hover:border-primary/30 group-hover:text-foreground/90"
          >
            {s}
          </li>
        ))}
      </ul>
      <span className="mt-5 inline-flex items-center gap-1 text-xs text-primary">
        Ver detalhes{" "}
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Button>
  );
}
