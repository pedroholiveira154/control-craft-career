import { FileText, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, stagger } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** E-mail, redes profissionais e currículo. */
export function Contact() {
  const { links } = profile;
  const items = [
    { label: "E-mail", value: links.email, href: `mailto:${links.email}`, Icon: Mail },
    {
      label: "LinkedIn",
      value: "Perfil profissional · networking e oportunidades",
      href: links.linkedin,
      Icon: Linkedin,
    },
    { label: "GitHub", value: "Projetos e desenvolvimento", href: links.github, Icon: Github },
    { label: "Instagram", value: "@pedroob_7", href: links.instagram, Icon: Instagram },
    // Currículo entra na lista somente quando o PDF estiver configurado
    ...(links.resume
      ? [{ label: "Currículo", value: "Baixar PDF", href: links.resume, Icon: FileText }]
      : []),
  ];
  return (
    <section id="contato" className="border-t border-border bg-blueprint">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading index="07" label="Contato" title="Vamos conversar" />
        <Reveal>
          <p className="max-w-xl text-muted-foreground">
            Aberto a estágios e oportunidades em automação, engenharia e tecnologia.
          </p>
        </Reveal>
        <Reveal group className="mt-10 grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          {items.map(({ label, value, href, Icon }, i) => (
            <div key={label} className="reveal-item" style={stagger(i)}>
              <a
                href={href}
                data-touch-focus
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={`${label}: ${value}`}
                className="group flex h-full items-center gap-4 rounded-xl border border-border bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/50 data-[active=true]:-translate-y-1 data-[active=true]:border-primary/50 hover:shadow-card focus-visible:border-primary focus-visible:outline-hidden active:scale-[0.98]"
              >
                <Icon className="size-5 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-foreground">{label}</span>
                  <span className="block truncate text-xs text-muted-foreground group-hover:text-primary">
                    {value}
                  </span>
                </span>
              </a>
            </div>
          ))}
        </Reveal>
      </div>
      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  );
}
