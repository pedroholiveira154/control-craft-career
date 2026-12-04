# Portfólio — TI, Engenharia e Automação

## Direção visual

- Fundo grafite/preto, cinzas, destaque dourado-latão discreto; malha técnica sutil (grid de engenharia) no fundo.
- Tipografia: Poppins (títulos) + Inter (texto) + JetBrains Mono (rótulos técnicos, ex.: "01 / PROJETOS").
- Hero com diagrama de blocos interativo (Hardware → Software → Dados → Processo) que reage à posição do cursor com parallax leve.

## Seções (página única com navegação fixa e âncoras)

1. Hero — nome, posicionamento central, CTAs (Projetos, Contato, Currículo).
2. Sobre mim — trajetória SENAI, interesses, traços pessoais.
3. Projetos — cards com problema, objetivo, contribuição, tecnologias, resultados:
  - Robótica / OBR (destaque: 10º de 174 equipes, Arduino, Raspberry Pi).
  - FilaZero (API Node/Express, MySQL, autenticação, estoque, totem).
  - Cada card abre painel de detalhes (modal acessível).
4. Experiência — linha do tempo: JSL Governança de TI (FreshService, SLA, dashboards), OBR, SENAI, voluntariado.
5. Competências — grupos: Automação & Embarcados, Desenvolvimento, Dados & Processos, Governança & Segurança.
6. Formação e certificações — SENAI, cibersegurança, Fortinet (itens editáveis).
7. Contato — GitHub, LinkedIn, e-mail, currículo (campos editáveis com placeholder claro).

## Interações

- Revelação suave de seções ao rolar, hover/foco em cards com leve inclinação e brilho que segue o cursor, feedback de clique, menu móvel.
- Tudo funciona por toque e teclado; `prefers-reduced-motion` desativa movimento.

## Dados que ficam editáveis (não inventados)

Nome de exibição, links, e-mail, PDF do currículo, foto, datas exatas, nomes dos cursos Fortinet — todos num único arquivo de dados com marcações "EDITAR".

## Detalhes técnicos

- Mantém o projeto React + TypeScript + Vite (TanStack Start) e Tailwind já existentes; sem novas bibliotecas (animações com IntersectionObserver e CSS).
- Estrutura: `src/data/portfolio.ts` (conteúdo), `src/components/portfolio/*` (Navbar, Hero, About, Projects, ProjectCard, ProjectDialog, Experience, Skills, Education, Contact, Footer, SectionHeading, Reveal), `src/hooks/use-reveal.ts`, `src/hooks/use-pointer-tilt.ts`.
- Tokens de cor em `src/styles.css` (oklch), fontes via `<link>` no head; SEO (título, descrição, og) na rota `/`, HTML semântico.
- Comentários em PT-BR; README.md completo em PT-BR (instalação com bun/npm, dev, build, preview, personalização, estrutura).
- Verificação: build sem erros, teste no navegador em desktop e móvel.