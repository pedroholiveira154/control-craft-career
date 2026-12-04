import { ChevronDown } from "lucide-react";
import { about, profile } from "@/data/portfolio";
import { Particles } from "./Particles";

/**
 * Abertura visual em tela cheia: a foto é o elemento principal, com apenas
 * uma frase curta. Nome, digitação, biografia e botões ficam na seção seguinte
 * (Intro). Foto, luz e textos entram de forma sincronizada.
 */
export function Hero() {
  /** Atraso de entrada de cada bloco, em milissegundos. */
  const enter = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <section id="inicio" aria-label="Abertura" className="hero-screen relative isolate flex items-end overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        {/*
          Enquadramento: no celular a foto cobre a tela; a partir do tablet o contêiner
          tem proporção de retrato (3:4) na altura total, mostrando rosto, ombros e tronco
          mesmo em monitores grandes, em vez de ampliar só o rosto.
        */}
        <div className="hero-photo-frame absolute inset-0 md:inset-y-0 md:right-[4%] md:left-auto md:aspect-[3/4] md:h-full lg:right-[8%]">
          <img
            src={profile.photo}
            alt=""
            width={900}
            height={1200}
            fetchPriority="high"
            className="hero-photo size-full object-cover object-[center_18%] md:object-top"
          />
        </div>
        {/* Degradês que fundem a foto ao fundo escuro e garantem a leitura do texto */}
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/55 to-background/5" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-background via-background/70 to-transparent md:block" />
        <div className="absolute inset-y-0 right-0 hidden w-[10%] bg-linear-to-l from-background to-transparent md:block" />
      </div>
      <div aria-hidden="true" className="hero-glow hero-in -top-24 left-[6%] -z-10 size-[28rem]" style={enter(300)} />
      <div aria-hidden="true" className="hero-glow hero-glow-alt hero-in right-[10%] bottom-[-8rem] -z-10 size-[22rem]" style={enter(500)} />
      <Particles />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-28 pb-32 md:pb-36">
        <p className="hero-in font-mono text-xs tracking-[0.3em] text-primary uppercase" style={enter(700)}>
          {profile.role}
        </p>
        <p
          className="hero-in mt-5 max-w-md font-display text-3xl leading-tight font-semibold text-foreground md:text-5xl"
          style={enter(850)}
        >
          {about.tagline}
        </p>
        <div aria-hidden="true" className="hero-in hero-rule mt-6 h-px w-24" style={enter(1000)} />
      </div>

      {/* Indicador de rolagem para a apresentação */}
      <a
        href="#apresentacao"
        aria-label="Rolar para a apresentação"
        className="hero-in group absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase transition-colors hover:text-primary"
        style={enter(1200)}
      >
        Role
        <span className="scroll-cue relative h-10 w-px overflow-hidden bg-border" />
        <ChevronDown className="scroll-chevron size-4 text-primary" />
      </a>
    </section>
  );
}
