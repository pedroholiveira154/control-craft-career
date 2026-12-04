import { useEffect, useMemo, useRef, useState } from "react";
import { Award, ExternalLink, FileText, X } from "lucide-react";
import { certificacoes, type Certificacao } from "@/data/certificacoes";
import { cn } from "@/lib/utils";
import { Reveal, stagger } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Quantidade exibida por vez; "Mostrar mais" carrega o próximo lote. */
const PAGE = 6;

/**
 * Certificações lidas de src/data/certificacoes.ts.
 * Grid de altura uniforme, filtros automáticos por instituição
 * e carregamento progressivo — nada aqui muda ao adicionar certificados.
 */
export function Certifications() {
  const [filter, setFilter] = useState("Todas");
  const [visible, setVisible] = useState(PAGE);
  const [selected, setSelected] = useState<Certificacao | null>(null);

  const institutions = useMemo(
    () => [...new Set(certificacoes.map((c) => c.instituicao))].sort(),
    [],
  );
  const list = filter === "Todas" ? certificacoes : certificacoes.filter((c) => c.instituicao === filter);
  // Filtros só aparecem quando a quantidade justifica
  const showFilters = institutions.length > 1 && certificacoes.length > PAGE;

  return (
    <section id="certificados" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading index="06" label="Certificados" title="Certificações e cursos" />

        {certificacoes.length === 0 ? (
          <Reveal>
            <div className="flex items-center gap-4 rounded-xl border border-dashed border-border p-6 text-muted-foreground">
              <Award className="size-5 shrink-0 text-primary" />
              <p className="text-sm">Novas certificações e cursos complementares serão publicados aqui em breve.</p>
            </div>
          </Reveal>
        ) : (
          <>
            {showFilters && (
              <div role="group" aria-label="Filtrar por instituição" className="mb-8 flex flex-wrap gap-2">
                {["Todas", ...institutions].map((name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={filter === name}
                    onClick={() => {
                      setFilter(name);
                      setVisible(PAGE);
                    }}
                    className={cn(
                      "rounded-full border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:border-primary focus-visible:outline-hidden active:scale-[0.97]",
                      filter === name
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
            <Reveal group>
            <ul className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, visible).map((c, i) => (
                <li key={c.id} className="reveal-item h-full" style={stagger(i % PAGE)}>
                  <div className="h-full">
                    <button
                      type="button"
                      onClick={() => setSelected(c)}
                      className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-card focus-visible:border-primary focus-visible:outline-hidden active:scale-[0.98]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
                        {c.imagem ? (
                          <img src={c.imagem} alt="" loading="lazy" className="zoom-img size-full object-contain" />
                        ) : (
                          <div className="grid size-full place-items-center bg-blueprint">
                            <Award className="size-8 text-primary/70" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="font-mono text-[11px] tracking-[0.15em] text-primary uppercase">
                          {[c.instituicao, c.data].filter(Boolean).join(" · ")}
                        </p>
                        <h3 className="mt-2 line-clamp-2 font-display text-base font-semibold text-foreground">{c.titulo}</h3>
                        {c.descricao && <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{c.descricao}</p>}
                      </div>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            </Reveal>
            {list.length > visible && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE)}
                  className="rounded-md border border-border px-5 py-2.5 text-sm text-foreground transition hover:border-primary/60 hover:text-primary"
                >
                  Mostrar mais ({list.length - visible})
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <CertificateDialog cert={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

/** Detalhes do certificado em <dialog> nativo; só mostra campos preenchidos. */
function CertificateDialog({ cert, onClose }: { cert: Certificacao | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (cert && !dlg.open) dlg.showModal();
    if (!cert && dlg.open) dlg.close();
  }, [cert]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="cert-dialog-title"
      className="m-auto max-h-[90vh] w-[min(760px,92vw)] overflow-y-auto rounded-xl border border-border bg-card p-0 text-card-foreground"
    >
      {cert && (
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-[0.15em] text-primary uppercase">
                {[cert.instituicao, cert.data, cert.categoria].filter(Boolean).join(" · ")}
              </p>
              <h3 id="cert-dialog-title" className="mt-2 font-display text-xl font-semibold">{cert.titulo}</h3>
            </div>
            <button type="button" onClick={onClose} aria-label="Fechar" className="shrink-0 rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <X className="size-5" />
            </button>
          </div>
          {cert.imagem && (
            <img src={cert.imagem} alt={`Certificado: ${cert.titulo}`} className="mt-6 w-full rounded-lg border border-border" />
          )}
          {cert.descricao && <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{cert.descricao}</p>}
          {(cert.arquivo || cert.link) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {cert.arquivo && (
                <a href={cert.arquivo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm hover:border-primary/60 hover:text-primary">
                  <FileText className="size-4" /> Abrir arquivo
                </a>
              )}
              {cert.link && (
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:brightness-110">
                  <ExternalLink className="size-4" /> Validar certificado
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
