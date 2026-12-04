import { useRef, type PointerEvent } from "react";
import { ArrowDown, FileText } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useTypewriter } from "@/hooks/use-typewriter";
import { Particles } from "./Particles";

/** Blocos do diagrama: representam a cadeia que o portfólio conecta. */
const blocks = [
  { code: "HW", label: "Hardware", depth: 10 },
  { code: "SW", label: "Software", depth: 18 },
  { code: "DT", label: "Dados", depth: 14 },
  { code: "PR", label: "Processo", depth: 8 },
];

/**
 * Seção inicial: a foto vem primeiro e as informações ficam logo abaixo.
 * Cada elemento entra em sequência (fade + slide), o texto de atuação é
 * digitado e o diagrama de blocos acompanha o cursor com parallax discreto.
 */
export function Hero() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const typed = useTypewriter(profile.typedAreas);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !diagramRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    diagramRef.current.style.setProperty("--px", `${(e.clientX - r.left) / r.width - 0.5}`);
    diagramRef.current.style.setProperty("--py", `${(e.clientY - r.top) / r.height - 0.5}`);
  };

  /** Atraso de entrada de cada bloco, em milissegundos. */
  const enter = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <section
      id="inicio"
      onPointerMove={onMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-blueprint pt-16"
    >
      {/* Fundo: manchas de luz em movimento lento e partículas */}
      <div aria-hidden="true" className="hero-glow -top-24 left-[8%] size-[26rem]" />
      <div aria-hidden="true" className="hero-glow right-[4%] bottom-0 size-[22rem] [animation-delay:-11s]" />
      <Particles />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,var(--background)_80%)]" />

      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-16 text-center">
        <figure className="hero-in group relative w-44 sm:w-52 md:w-60">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[1.75rem] border border-primary/20" />
          <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-primary/40 shadow-card">
            <img
              src={profile.photo}
              alt={`Retrato de ${profile.name}`}
              width={900}
              height={1200}
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </figure>

        <p className="hero-in mt-10 font-mono text-xs tracking-[0.25em] text-primary uppercase" style={enter(120)}>
          {profile.role}
        </p>
        <h1
          className="hero-in mt-4 font-display text-3xl leading-tight font-semibold text-foreground sm:text-4xl md:text-5xl"
          style={enter(220)}
        >
          {profile.name}
        </h1>

        {/* Leitores de tela recebem a frase completa; a versão digitada é apenas visual */}
        <p className="hero-in mt-6 text-lg text-foreground/90 md:text-xl" style={enter(320)}>
          <span className="sr-only">{profile.headline}</span>
          <span aria-hidden="true">
            <span className="block min-h-[1.75em]">
              Conecto <span className="text-gold font-medium">{typed}</span>
              <span className="type-caret" />
            </span>
            <span className="block">para desenvolver soluções inteligentes e eficientes.</span>
          </span>
        </p>
        <p className="hero-in mt-4 max-w-xl text-muted-foreground" style={enter(420)}>
          {profile.objective}
        </p>

        <div className="hero-in mt-9 flex flex-wrap justify-center gap-3" style={enter(520)}>
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110 active:scale-[0.97]"
          >
            Ver projetos <ArrowDown className="size-4" />
          </a>
          <a
            href="#contato"
            className="inline-flex items-center rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:border-primary/60 hover:text-primary active:scale-[0.97]"
          >
            Contato
          </a>
          {/* Botão de currículo só aparece quando o PDF estiver configurado */}
          {profile.links.resume && (
            <a
              href={profile.links.resume}
              download
              className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium text-muted-foreground transition hover:text-foreground active:scale-[0.97]"
            >
              <FileText className="size-4" /> Currículo
            </a>
          )}
        </div>

        <div
          ref={diagramRef}
          aria-hidden="true"
          className="hero-in relative mt-14 grid w-full grid-cols-2 gap-3 sm:grid-cols-4"
          style={enter(640)}
        >
          <div className="absolute top-1/2 right-6 left-6 hidden h-px bg-linear-to-r from-transparent via-primary/50 to-transparent sm:block" />
          {blocks.map((b) => (
            <div
              key={b.code}
              className="relative flex items-center gap-3 rounded-lg border border-border bg-card/80 p-3 text-left shadow-card backdrop-blur-sm transition-transform duration-300 ease-out motion-reduce:transform-none"
              style={{ transform: `translate(calc(var(--px, 0) * ${b.depth}px), calc(var(--py, 0) * ${b.depth}px))` }}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-md border border-primary/40 font-mono text-xs text-primary">
                {b.code}
              </span>
              <span className="font-display text-sm text-foreground">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
