import { ArrowDown, FileText } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useTypewriter } from "@/hooks/use-typewriter";
import { Particles } from "./Particles";

/**
 * Seção inicial em tela cheia: a foto ocupa todo o fundo e o nome aparece
 * em destaque por cima. Em telas pequenas o nome vira as iniciais (P.H.).
 * Cada elemento entra em sequência (fade + slide) e a área de atuação é digitada.
 */
export function Hero() {
  const typed = useTypewriter(profile.typedAreas);

  /** Atraso de entrada de cada bloco, em milissegundos. */
  const enter = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <section id="inicio" className="relative isolate flex min-h-svh items-end overflow-hidden">
      {/* Foto de fundo em tela cheia, com aproximação lenta na entrada */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src={profile.photo}
          alt=""
          width={900}
          height={1200}
          className="hero-photo size-full object-cover object-[center_20%] md:ml-auto md:w-[62%]"
        />
        {/* Degradês que fundem a foto ao fundo escuro e garantem a leitura do texto */}
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-background/10" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-background via-background/85 to-transparent md:block md:w-[70%]" />
      </div>
      <div aria-hidden="true" className="hero-glow -top-24 left-[8%] -z-10 size-[26rem]" />
      <Particles />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-28 pb-24 md:pb-28">
        <p className="hero-in font-mono text-xs tracking-[0.3em] text-primary uppercase" style={enter(200)}>
          {profile.role}
        </p>

        <h1
          className="hero-in mt-4 font-display leading-[0.9] font-semibold tracking-tight text-foreground"
          style={enter(320)}
        >
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden="true" className="text-gold block text-[clamp(5rem,28vw,9rem)] sm:hidden">
            {profile.initials}
          </span>
          <span aria-hidden="true" className="hidden text-[clamp(4rem,10vw,8.5rem)] sm:block">
            Pedro
            <br />
            <span className="text-gold">Henrique</span>
          </span>
        </h1>

        {/* Leitores de tela recebem a frase completa; a versão digitada é apenas visual */}
        <p className="hero-in mt-6 max-w-xl text-lg text-foreground/90 md:text-xl" style={enter(460)}>
          <span className="sr-only">{profile.headline}</span>
          <span aria-hidden="true">
            <span className="block min-h-[1.75em]">
              Conecto <span className="text-gold font-medium">{typed}</span>
              <span className="type-caret" />
            </span>
            <span className="block">para desenvolver soluções inteligentes e eficientes.</span>
          </span>
        </p>

        <div className="hero-in mt-8 flex flex-wrap gap-3" style={enter(600)}>
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110 active:scale-[0.97]"
          >
            Ver projetos <ArrowDown className="size-4" />
          </a>
          <a
            href="#contato"
            className="inline-flex items-center rounded-md border border-border bg-background/40 px-5 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition hover:border-primary/60 hover:text-primary active:scale-[0.97]"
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
      </div>

      {/* Indicador de rolagem */}
      <a
        href="#sobre"
        aria-label="Rolar para a próxima seção"
        className="hero-in absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase transition hover:text-primary"
        style={enter(900)}
      >
        Role
        <span className="scroll-cue relative h-10 w-px overflow-hidden bg-border" />
      </a>
    </section>
  );
}
