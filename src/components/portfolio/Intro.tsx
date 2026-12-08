import type { ReactNode } from "react";
import { ArrowDown, FileText } from "lucide-react";
import { about, profile } from "@/data/portfolio";
import { useMagnetic } from "@/hooks/use-magnetic";
import { useTypewriter } from "@/hooks/use-typewriter";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { stagger } from "./Reveal";

/**
 * Apresentação profissional, logo após a abertura: nome, frase com digitação,
 * objetivo, interesses e botões magnéticos. Tudo reaproveitado de portfolio.ts.
 */
export function Intro() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const typed = useTypewriter(profile.typedAreas, { startMs: 450, enabled: visible });
  const longest = profile.typedAreas.reduce((a, b) => (a.length > b.length ? a : b), "");
  return (
    <section id="apresentacao" className="section-glow relative isolate">
      {/* A seção ocupa a largura toda para a luz dourada não ser cortada nas laterais */}
      <div
        ref={ref}
        className="reveal-group mx-auto grid max-w-6xl gap-12 px-6 py-28 md:py-36 lg:grid-cols-[1.5fr_1fr] lg:items-end"
      >
        <div>
          <p
            className="reveal-item font-mono text-xs tracking-[0.25em] text-primary uppercase"
            style={stagger(0)}
          >
            Apresentação
          </p>
          <h1
            className="reveal-item mt-4 font-display text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl leading-[0.92] font-semibold text-foreground"
            style={stagger(1)}
          >
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true" className="text-gold sm:hidden">
              {profile.initials}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              {profile.shortName.split(" ")[0]}{" "}
              <span className="text-gold">{profile.shortName.split(" ").slice(1).join(" ")}</span>
            </span>
          </h1>

          {/* Leitores de tela recebem a frase completa; a versão digitada é apenas visual */}
          <p
            className="reveal-item mt-8 max-w-xl text-lg text-foreground/90 md:text-xl"
            style={stagger(2)}
          >
            <span className="sr-only">{profile.headline}</span>
            <span aria-hidden="true">
              <span className="typewriter-space">
                <span className="invisible" aria-hidden="true">
                  Conecto {longest}
                  <span className="type-caret" />
                </span>
                <span className="typewriter-text">
                  Conecto <span className="text-gold font-medium">{typed}</span>
                  <span className="type-caret" />
                </span>
              </span>
              <span className="block">para desenvolver soluções inteligentes e eficientes.</span>
            </span>
          </p>

          <p
            className="reveal-item mt-6 max-w-xl leading-relaxed text-muted-foreground"
            style={stagger(3)}
          >
            {profile.objective}
          </p>

          <div className="reveal-item mt-10 flex flex-wrap gap-3" style={stagger(4)}>
            <MagneticLink href="#projetos" primary>
              Ver projetos <ArrowDown className="size-4" />
            </MagneticLink>
            <MagneticLink href="#experiencia">Experiência</MagneticLink>
            <MagneticLink href="#contato">Contato</MagneticLink>
            {/* Botão de currículo só aparece quando o PDF estiver configurado */}
            {profile.links.resume && (
              <MagneticLink href={profile.links.resume} download>
                <FileText className="size-4" /> Currículo
              </MagneticLink>
            )}
          </div>
        </div>

        <div className="reveal-item border-l border-border pl-6" style={stagger(5)}>
          <h2 className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
            Áreas de interesse
          </h2>
          <ul className="mt-4 space-y-2.5">
            {about.intersections.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                <span className="size-1.5 shrink-0 rounded-full bg-primary" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Botão com atração magnética: o wrapper se move, o layout original não muda. */
function MagneticLink({
  href,
  primary = false,
  download = false,
  children,
}: {
  href: string;
  primary?: boolean;
  download?: boolean;
  children: ReactNode;
}) {
  const ref = useMagnetic<HTMLAnchorElement>();
  return (
    <Button asChild variant={primary ? "default" : "outline"} className="h-auto p-0">
      <a
        ref={ref}
        href={href}
        download={download || undefined}
        className={cn(
          "magnetic btn-base inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium",
          primary
            ? "btn-gold bg-primary text-primary-foreground"
            : "border border-border bg-background/40 text-foreground hover:border-primary/60 hover:text-primary",
        )}
      >
        {children}
      </a>
    </Button>
  );
}
