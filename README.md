# Portfólio — Pedro Henrique Bispo de Oliveira

Portfólio pessoal de um profissional em formação que conecta **Tecnologia da Informação, Engenharia e Automação** para desenvolver soluções inteligentes e eficientes, com direcionamento para a **Engenharia de Controle e Automação**.

## Objetivo

Apresentar a trajetória, os projetos (OBR, FilaZero), a experiência em Governança de TI (JSL) e as competências técnicas de forma clara para recrutadores de TI e profissionais de engenharia.

## Proposta visual

- Paleta escura (grafite, preto e cinza) com destaque latão/dourado discreto.
- Malha técnica de fundo inspirada em papel milimetrado de engenharia.
- Tipografia: Poppins (títulos), Inter (texto) e JetBrains Mono (rótulos técnicos).
- Interações sutis: revelação ao rolar, cards com inclinação e brilho que seguem o cursor, diagrama do topo com parallax discreto.
- Acessível: navegação por teclado, toque e respeito a `prefers-reduced-motion`.

## Tecnologias

- React 19 + TypeScript
- Vite + TanStack Start / TanStack Router (renderização no servidor e SEO)
- Tailwind CSS v4
- lucide-react (ícones)

Nenhuma biblioteca de animação: os efeitos usam CSS e `IntersectionObserver`.

## Estrutura

```text
src/
├── data/portfolio.ts          # TODO o conteúdo do site (textos, projetos, links)
├── components/portfolio/      # Seções e componentes reutilizáveis
│   ├── Navbar.tsx  Hero.tsx  About.tsx  Projects.tsx
│   ├── ProjectCard.tsx  ProjectDialog.tsx  Experience.tsx
│   ├── Skills.tsx  Education.tsx  Contact.tsx
│   └── Reveal.tsx  SectionHeading.tsx
├── hooks/
│   ├── use-reveal.ts          # animação de entrada ao rolar
│   └── use-pointer-tilt.ts    # inclinação/brilho seguindo o cursor
├── routes/
│   ├── __root.tsx             # layout raiz, fontes e metadados globais
│   └── index.tsx              # página do portfólio + SEO
└── styles.css                 # tokens de cor, fontes e animações
```

## Como executar

Pré-requisitos: [Bun](https://bun.sh) (recomendado) ou Node.js 20+ com npm.

```bash
git clone <url-do-repositorio>
cd <pasta-do-projeto>

# instalar dependências
bun install        # ou: npm install

# ambiente de desenvolvimento
bun run dev        # ou: npm run dev
```

Abra **http://localhost:8080** no navegador (a porta aparece no terminal).

### Versão de produção

```bash
bun run build      # ou: npm run build
bun run preview    # ou: npm run preview — visualiza o build localmente
```

## Personalização

Tudo fica em `src/data/portfolio.ts`. Procure por **`EDITAR`**:

- **Links**: `profile.links` (GitHub, LinkedIn).
- **Currículo (futuro)**: coloque o PDF em `public/curriculo.pdf` e preencha `profile.links.resume: "/curriculo.pdf"`. Os botões de download só aparecem quando esse campo está preenchido.
- **Certificados**: adicione objetos em `src/data/certificacoes.ts` (imagens/PDFs em `public/certificados/`). Filtros por instituição e o botão "Mostrar mais" aparecem sozinhos conforme a lista cresce.
- **Projetos**: adicione objetos ao array `projects` (problema, objetivo, contribuição, tecnologias, resultados).
- **Experiências / Formação / Competências**: arrays `experiences`, `education` e `skillGroups`.
- **Cores**: variáveis em `:root` no `src/styles.css`.
- **SEO**: título e descrição em `src/routes/index.tsx`.

## Observações

- Não é necessário nenhum arquivo `.env`.
- Testes: `bun run test`.
