import { useAnimatedDialog } from "@/hooks/use-animated-dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/data/portfolio";

/**
 * Detalhes do projeto usando o <dialog> nativo: foco, tecla Esc e
 * acessibilidade já vêm do navegador, sem biblioteca extra.
 */
export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { ref, content: displayed, close, onKeyDown } = useAnimatedDialog(project, onClose);

  return (
    <dialog
      ref={ref}
      onKeyDown={onKeyDown}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      // Clique no fundo (fora do conteúdo) fecha o diálogo
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[90vh] w-[min(720px,92vw)] overflow-y-auto rounded-xl border border-border bg-card p-0 text-card-foreground"
    >
      {displayed && (
        <div className="p-7 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-[0.15em] text-primary uppercase">
                {displayed.tag}
              </p>
              <h3 id="project-dialog-title" className="mt-2 font-display text-2xl font-semibold">
                {displayed.title}
              </h3>
            </div>
            <Button
              variant="ghost"
              type="button"
              onClick={close}
              aria-label="Fechar"
              className="shrink-0 rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-5" />
            </Button>
          </div>
          <dl className="mt-8 grid gap-6 md:grid-cols-2">
            <Block title="Problema">{displayed.problem}</Block>
            <Block title="Objetivo">{displayed.goal}</Block>
          </dl>
          <List title="Minha contribuição" items={displayed.contribution} />
          <List title="Resultados" items={displayed.results} />
          <h4 className="mt-8 font-mono text-xs tracking-[0.2em] text-primary uppercase">
            Tecnologias
          </h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {displayed.stack.map((s) => (
              <li
                key={s}
                className="rounded border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {s}
              </li>
            ))}
          </ul>
          {(displayed.demo || displayed.repository) && (
            <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
              {displayed.demo && (
                <a
                  href={displayed.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <ExternalLink className="size-4" /> Abrir projeto
                </a>
              )}
              {displayed.repository && (
                <a
                  href={displayed.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Github className="size-4" /> Ver no GitHub
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

function Block({ title, children }: { title: string; children: string }) {
  return (
    <div>
      <dt className="font-mono text-xs tracking-[0.2em] text-primary uppercase">{title}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</dd>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <h4 className="mt-8 font-mono text-xs tracking-[0.2em] text-primary uppercase">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-sm text-foreground/90">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> {i}
          </li>
        ))}
      </ul>
    </>
  );
}
