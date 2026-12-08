import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/portfolio";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Intro } from "@/components/portfolio/Intro";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { Education } from "@/components/portfolio/Education";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { useTouchFocus } from "@/hooks/use-touch-focus";

const title = "Pedro Henrique — TI, Engenharia e Automação";
const description =
  "Portfólio de Pedro Henrique Bispo de Oliveira: tecnologia da informação, robótica e desenvolvimento rumo à Engenharia de Controle e Automação.";

// Página única: cada seção é uma âncora navegável pelo menu fixo.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: profile.photo },
      { name: "twitter:image", content: profile.photo },
    ],
  }),
  component: Index,
});

function Index() {
  useTouchFocus();
  return (
    <>
      <a
        href="#apresentacao"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
