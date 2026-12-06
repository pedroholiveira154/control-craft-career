import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

/**
 * Envolve conteúdo com a animação de entrada ao rolar.
 * Com `group`, o contêiner não se move: apenas os filhos marcados com
 * a classe "reveal-item" entram em sequência (ordem definida por --i).
 * Um único observer por grupo, em vez de um por elemento.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  group = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  group?: boolean;
}) {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(group ? "reveal-group" : "reveal", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Índice de escalonamento para filhos de um grupo: style={stagger(i)}. */
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;
