import { Reveal } from "./Reveal";

/** Cabeçalho padrão das seções, com índice técnico em fonte mono (ex.: "02 / PROJETOS"). */
export function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <Reveal className="mb-12">
      <p className="font-mono text-xs tracking-[0.25em] text-primary uppercase">
        {index} / {label}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">{title}</h2>
      <div className="mt-5 h-px w-16 bg-primary/60" />
    </Reveal>
  );
}
