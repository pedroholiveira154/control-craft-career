import { useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectDialog } from "./ProjectDialog";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Lista de projetos em destaque; o card selecionado abre o diálogo de detalhes. */
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section id="projetos" className="border-y border-border bg-blueprint">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading index="02" label="Projetos" title="Integração na prática" />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <ProjectCard project={p} index={i} onOpen={() => setSelected(p)} />
            </Reveal>
          ))}
        </div>
      </div>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
