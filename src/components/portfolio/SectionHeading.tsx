import { Reveal, stagger } from "./Reveal";

/** Cabeçalho padrão das seções: índice, título e linha dourada entram em sequência. */
export function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <Reveal group className="mb-12">
      <p className="reveal-item font-mono text-xs tracking-[0.25em] text-primary uppercase" style={stagger(0)}>
        {index} / {label}
      </p>
      <h2 className="reveal-item mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl" style={stagger(1)}>
        {title}
      </h2>
      <div className="reveal-line mt-5 h-px w-16 bg-primary/60" style={stagger(2)} />
    </Reveal>
  );
}
