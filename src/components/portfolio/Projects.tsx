import { useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectDialog } from "./ProjectDialog";
import { Reveal, stagger } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Lista de projetos em destaque; o card selecionado abre o diálogo de detalhes. */
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section id="projetos" className="border-y border-border bg-blueprint">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading index="02" label="Projetos" title="Integração na prática" />
        <Reveal group className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <div key={p.id} className="reveal-item" style={stagger(i)}>
              <ProjectCard project={p} index={i} onOpen={() => setSelected(p)} />
            </div>
          ))}
        </Reveal>
      </div>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
