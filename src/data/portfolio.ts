/**
 * Conteúdo do portfólio centralizado em um único arquivo.
 * Para personalizar o site, edite apenas este arquivo.
 * Itens marcados com "EDITAR" são espaços reservados para dados que ainda precisam ser preenchidos.
 */

import retrato from "@/assets/perfil/pedro-henrique-retrato.jpg.asset.json";

export const profile = {
  name: "Pedro Henrique Bispo de Oliveira",
  shortName: "Pedro Henrique",
  /** Versão curta do nome exibida no topo em telas pequenas */
  initials: "P.H.",
  role: "TI · Engenharia · Automação",
  headline:
    "Conecto Tecnologia da Informação, Engenharia e Automação para desenvolver soluções inteligentes e eficientes.",
  /** Foto exibida no início da página. Para trocar, substitua o arquivo em src/assets/perfil. */
  photo: retrato.url,
  /** Áreas alternadas pelo efeito de digitação do início. */
  typedAreas: ["Tecnologia da Informação", "Engenharia", "Automação", "Desenvolvimento de Software"],
  objective:
    "Profissional em formação construindo carreira em Engenharia de Controle e Automação, com a experiência em TI como diferencial.",
  links: {
    github: "https://github.com/pedroholiveira154",
    linkedin: "https://www.linkedin.com/in/pedro-henrique-oliveira-b63326327/",
    instagram: "https://www.instagram.com/pedroob_7",
    email: "pedrohenriiqueoh@gmail.com",
    /**
     * Currículo (funcionalidade futura): deixe vazio enquanto não houver PDF.
     * Para ativar, coloque o arquivo em /public/curriculo.pdf e preencha "/curriculo.pdf".
     * Os botões de download só aparecem quando este campo está preenchido.
     */
    resume: "",
  },
};

export const about = {
  /** Frase curta da abertura e título da seção Sobre. */
  tagline: "Do código ao chão de fábrica",
  paragraphs: [
    "Minha trajetória começou na formação técnica no SENAI, onde descobri que o que mais me motiva não é apenas escrever código, mas entender como sistemas, equipamentos e processos se conectam.",
    "Desenvolvi aplicações web completas, participei por cerca de dois anos da Olimpíada Brasileira de Robótica e atuei em Governança de TI na JSL. Cada experiência reforçou o mesmo direcionamento: a Engenharia de Controle e Automação.",
    "Busco aplicar pensamento lógico, organização de processos e tecnologia para resolver problemas reais — do software ao hardware.",
  ],
  traits: [
    "Curiosidade técnica",
    "Pensamento lógico",
    "Adaptabilidade",
    "Iniciativa",
    "Pragmatismo",
    "Foco em soluções",
  ],
  intersections: [
    "Engenharia de Controle e Automação",
    "Tecnologia da Informação",
    "Desenvolvimento de software",
    "Sistemas embarcados e robótica",
    "Automação de processos",
    "Governança de TI",
    "Análise de dados",
  ],
};

export type Project = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  goal: string;
  contribution: string[];
  stack: string[];
  results: string[];
  highlight?: string;
  /** Endereços externos opcionais, exibidos apenas quando informados. */
  repository?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: "obr",
    tag: "Robótica · Hardware + Software",
    title: "Olimpíada Brasileira de Robótica — OBR",
    summary:
      "Cerca de dois anos programando, construindo e mantendo robôs autônomos em competição nacional.",
    highlight: "10º lugar entre 174 equipes",
    problem:
      "Construir um robô autônomo capaz de cumprir desafios de percurso e resgate, com tempo e recursos limitados.",
    goal:
      "Integrar sensores, atuadores e lógica de controle em um sistema confiável sob condições reais de competição.",
    contribution: [
      "Programação da lógica de controle do robô",
      "Construção e manutenção de componentes mecânicos e eletrônicos",
      "Uso de Arduino e Raspberry Pi na integração hardware–software",
      "Testes, diagnóstico de falhas e ajustes iterativos em equipe",
    ],
    stack: ["Arduino", "Raspberry Pi", "Sensores", "Lógica de programação"],
    results: [
      "10º lugar entre 174 equipes",
      "Base prática em robótica, integração de sistemas e trabalho em equipe",
    ],
  },
  {
    id: "filazero",
    tag: "Sistema · Integração full stack",
    title: "FilaZero — Autoatendimento para cantina",
    summary:
      "Sistema de pedidos inspirado em totens comerciais, integrando interface, API e banco de dados.",
    problem:
      "Filas e processos manuais tornavam lentos os pedidos na cantina escolar.",
    goal:
      "Modernizar o fluxo de pedidos com autoatendimento e dar à administração controle sobre estoque e registros.",
    contribution: [
      "Interface de autoatendimento e estruturação dos fluxos de navegação",
      "API REST com Node.js e Express",
      "Integração com banco de dados MySQL",
      "Autenticação e controle de permissões",
      "Painel administrativo e gerenciamento de estoque",
      "Registro de pedidos integrando frontend, backend e banco",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MySQL"],
    results: [
      "Fluxo de pedidos de ponta a ponta, do totem ao registro no banco",
      "Aplicação de conceitos de segurança e arquitetura de software",
    ],
  },
  {
    id: "oceano",
    tag: "Jogos · Integração com API",
    title: "Oceano",
    summary:
      "Projeto escolar com cinco experiências interativas em uma temática submarina, incluindo jogos e consulta de espécies marinhas.",
    problem:
      "Reunir diferentes jogos e dados sobre espécies marinhas em uma experiência com identidade visual única.",
    goal:
      "Criar um hub de entretenimento e exploração com páginas conectadas e funcionalidades em JavaScript.",
    contribution: [
      "Desenvolvimento de jogo da forca, jogo da velha, troca-palavras e Ocean Clicker",
      "Consulta de dados reais de espécies na API FishWatch, da NOAA Fisheries",
      "Animações, efeitos de fundo e navegação entre as páginas",
      "Persistência da evolução do Ocean Clicker no navegador",
    ],
    stack: ["HTML", "CSS", "JavaScript", "JSON", "API FishWatch", "Bootstrap"],
    results: [
      "Cinco experiências reunidas em um único projeto",
      "Integração com uma API pública para apresentar informações sobre peixes",
    ],
    repository: "https://github.com/pedroholiveira154/Oceano",
    demo: "https://pedroholiveira154.github.io/Oceano/",
  },
  {
    id: "relatorio",
    tag: "Automação · Geração de documentos",
    title: "Relatório de Pedido de Compra",
    summary:
      "Gerador de pedidos de compra com cálculo de valores, relatório formatado, exportação em PDF e impressão.",
    problem:
      "Transformar os dados de um pedido de compra em um documento organizado para consulta e compartilhamento.",
    goal:
      "Centralizar informações do pedido e automatizar a montagem do relatório final.",
    contribution: [
      "Formulário para fornecedor, centro de custo, itens, responsáveis e observações",
      "Cálculo dos totais dos itens e do valor total do pedido",
      "Montagem do documento com áreas de assinatura",
      "Exportação em PDF com html2pdf.js e impressão pelo navegador",
    ],
    stack: ["HTML", "CSS", "JavaScript", "html2pdf.js"],
    results: [
      "Relatório gerado a partir dos dados preenchidos no formulário",
      "Documento pronto para exportação em PDF ou impressão",
    ],
    repository: "https://github.com/pedroholiveira154/relatorio",
    demo: "https://relatorio-black.vercel.app/",
  },
  {
    id: "todo-kanban",
    tag: "Produtividade · Kanban",
    title: "Kanban Task Manager",
    summary:
      "Quadro de tarefas com colunas A Fazer, Fazendo e Concluído, movimentação por arrastar e soltar e salvamento local.",
    problem:
      "Organizar tarefas e acompanhar visualmente o andamento de cada atividade.",
    goal:
      "Criar um gerenciador simples que preserve as tarefas e permita atualizar seu status por drag and drop.",
    contribution: [
      "Cadastro e remoção de tarefas, com validação de itens vazios e duplicados",
      "Movimentação entre colunas com a API Drag and Drop",
      "Contadores automáticos por status e data de criação das tarefas",
      "Persistência dos dados com LocalStorage e proteção do texto com escape de HTML",
    ],
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage", "Drag and Drop API"],
    results: [
      "Fluxo completo de organização das tarefas em três estados",
      "Dados preservados no navegador entre acessos",
    ],
    repository: "https://github.com/pedroholiveira154/toDo",
    demo: "https://pedroholiveira154.github.io/toDo/",
  },
  {
    id: "drag-and-drop",
    tag: "Jogo · Lógica de combinação",
    title: "Drag and Drop",
    summary:
      "Jogo de descoberta em que o jogador arrasta e combina elementos para desbloquear novos itens.",
    problem:
      "Criar uma mecânica de descoberta baseada na combinação de dois elementos.",
    goal:
      "Permitir experimentar combinações, receber feedback e acompanhar os elementos já descobertos.",
    contribution: [
      "Interações de arrastar e soltar com a API Drag and Drop",
      "Catálogo de elementos e receitas separado da lógica principal",
      "Combinações independentes da ordem dos elementos",
      "Contador de descobertas, categorias visuais e mensagens de feedback",
    ],
    stack: ["HTML", "CSS", "JavaScript", "SweetAlert2", "Drag and Drop API"],
    results: [
      "Novos elementos liberados automaticamente após combinações válidas",
      "Estrutura de dados preparada para incluir novos elementos e receitas",
    ],
    repository: "https://github.com/pedroholiveira154/DragAndDrop",
    demo: "https://pedroholiveira154.github.io/DragAndDrop/",
  },
];

export type Experience = {
  period: string;
  title: string;
  org: string;
  description: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    period: "Programa de férias", // EDITAR: adicione o período (ex.: Jan–Fev 2026)
    title: "Governança de TI",
    org: "JSL",
    description:
      "Uso de dados e ferramentas corporativas para apoiar decisões e melhorar a eficiência operacional.",
    points: [
      "Dashboards no FreshService",
      "Acompanhamento de indicadores de atendimento e SLA",
      "Análise de chamados abertos, resolvidos e pendentes",
      "Organização de informações e permissões",
      "Apoio à resolução de chamados",
    ],
  },
  {
    period: "~2 anos", // EDITAR: adicione os anos de participação
    title: "Equipe de robótica",
    org: "Olimpíada Brasileira de Robótica",
    description: "Programação, construção e manutenção de robôs autônomos.",
    points: ["Arduino e Raspberry Pi", "10º lugar entre 174 equipes"],
  },
  {
    period: "Formação técnica", // EDITAR: adicione o período
    title: "Atividades acadêmicas e workshops",
    org: "SENAI",
    description:
      "Projetos acadêmicos, experimentos e workshops de tecnologia ao longo da formação.",
    points: ["Workshops de tecnologia", "Projetos acadêmicos e experimentais"],
  },
  {
    period: "Voluntariado",
    title: "Atividades educacionais de programação",
    org: "Voluntário", // EDITAR: nome da instituição
    description: "Apoio voluntário no ensino de programação.",
    points: ["Compartilhamento de conhecimento em lógica e programação"],
  },
];

export const skillGroups = [
  {
    title: "Automação & Embarcados",
    items: ["Arduino", "Raspberry Pi", "Robótica", "Integração hardware–software", "Python (básico)"],
  },
  {
    title: "Desenvolvimento",
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node.js", "Express", "MySQL", "PHP (básico)", "Java (básico)", "Git"],
  },
  {
    title: "Dados & Processos",
    items: ["Power BI", "Office", "Scrum", "Kanban", "Melhoria de processos"],
  },
  {
    title: "Governança & Segurança",
    items: ["FreshService", "Indicadores e SLA", "Gestão de permissões", "Cibersegurança"],
  },
];

export type Education = {
  kind: "Formação escolar" | "Formação técnica";
  title: string;
  org: string;
  /** Ano de conclusão */
  year: string;
  detail: string;
};

/** Formação em ordem cronológica (da mais antiga/ampla para a mais recente). */
export const education: Education[] = [
  {
    kind: "Formação escolar",
    title: "Ensino Fundamental e Ensino Médio",
    org: "Escola SESI · instituição privada",
    year: "2026",
    detail: "Educação básica completa, com aproximadamente 12 anos de trajetória escolar.",
  },
  {
    kind: "Formação técnica",
    title: "Técnico em Desenvolvimento de Sistemas",
    org: "SENAI Nami Jafet",
    year: "2026",
    detail: "Curso técnico com foco em desenvolvimento de software, banco de dados e projetos aplicados.",
  },
];

/** Itens da navegação; o id corresponde ao id de cada seção */
export const navItems = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "experiencia", label: "Experiência" },
  { id: "competencias", label: "Competências" },
  { id: "formacao", label: "Formação" },
  { id: "certificados", label: "Certificados" },
  { id: "contato", label: "Contato" },
];
