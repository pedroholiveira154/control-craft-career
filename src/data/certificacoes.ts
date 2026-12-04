/**
 * Certificações e cursos complementares.
 *
 * Para adicionar um certificado, basta:
 *   1. publicar o PDF e a imagem no CDN com `lovable-assets create`
 *      (os pontificadores .asset.json ficam em src/assets/certificados/);
 *   2. importar os dois pontificadores aqui em cima;
 *   3. incluir um objeto na lista `certificacoes`.
 * Nenhum componente ou CSS precisa ser alterado.
 *
 * Campos opcionais vazios ("") ou ausentes simplesmente não aparecem na tela.
 * A lista é exibida da mais recente para a mais antiga.
 */

import googleCapacitaPdf from "@/assets/certificados/google-capacita.pdf.asset.json";
import googleCapacitaImg from "@/assets/certificados/google-capacita.jpg.asset.json";
import aluraGitPdf from "@/assets/certificados/alura-git.pdf.asset.json";
import aluraGitImg from "@/assets/certificados/alura-git.jpg.asset.json";
import aluraExcelPdf from "@/assets/certificados/alura-excel.pdf.asset.json";
import aluraExcelImg from "@/assets/certificados/alura-excel.jpg.asset.json";
import fortinetAssociatePdf from "@/assets/certificados/fortinet-associate.pdf.asset.json";
import fortinetAssociateImg from "@/assets/certificados/fortinet-associate.jpg.asset.json";
import fortinetFundamentalsPdf from "@/assets/certificados/fortinet-fundamentals.pdf.asset.json";
import fortinetFundamentalsImg from "@/assets/certificados/fortinet-fundamentals.jpg.asset.json";
import fortinetFgateOperatorPdf from "@/assets/certificados/fortinet-fgate-operator.pdf.asset.json";
import fortinetFgateOperatorImg from "@/assets/certificados/fortinet-fgate-operator.jpg.asset.json";
import fortinetTechIntroPdf from "@/assets/certificados/fortinet-tech-intro.pdf.asset.json";
import fortinetTechIntroImg from "@/assets/certificados/fortinet-tech-intro.jpg.asset.json";
import fortinetThreatLandscapePdf from "@/assets/certificados/fortinet-threat-landscape.pdf.asset.json";
import fortinetThreatLandscapeImg from "@/assets/certificados/fortinet-threat-landscape.jpg.asset.json";
import fortinetNetworkingPdf from "@/assets/certificados/fortinet-networking.pdf.asset.json";
import fortinetNetworkingImg from "@/assets/certificados/fortinet-networking.jpg.asset.json";
import fortinetGettingStartedPdf from "@/assets/certificados/fortinet-getting-started.pdf.asset.json";
import fortinetGettingStartedImg from "@/assets/certificados/fortinet-getting-started.jpg.asset.json";
import simparLgpdPdf from "@/assets/certificados/simpar-lgpd.pdf.asset.json";
import simparLgpdImg from "@/assets/certificados/simpar-lgpd.jpg.asset.json";
import simparDirecaoPdf from "@/assets/certificados/simpar-direcao-preventiva.pdf.asset.json";
import simparDirecaoImg from "@/assets/certificados/simpar-direcao-preventiva.jpg.asset.json";
import simplificaPowerExcelPdf from "@/assets/certificados/simplifica-power-excel.pdf.asset.json";
import simplificaPowerExcelImg from "@/assets/certificados/simplifica-power-excel.jpg.asset.json";

export type Certificacao = {
  id: string;
  titulo: string;
  instituicao: string;
  data: string;
  categoria?: string;
  descricao?: string;
  /** Imagem do certificado (png/jpg/webp) */
  imagem?: string;
  /** Arquivo do certificado (ex.: PDF) */
  arquivo?: string;
  /** Link de validação, quando disponível */
  link?: string;
};

export const certificacoes: Certificacao[] = [
  {
    id: "google-capacita-gemini",
    titulo: "Capacita+: Construa com o Gemini",
    instituicao: "Google Cloud",
    data: "set 2026",
    categoria: "Nuvem e IA",
    descricao:
      "Formação híbrida realizada em 25 de setembro de 2026, das 09h30 às 11h30, em parceria com instituições de ensino superior.",
    imagem: googleCapacitaImg.url,
    arquivo: googleCapacitaPdf.url,
  },
  {
    id: "alura-git-github",
    titulo: "Git e GitHub: compartilhando e colaborando em projetos",
    instituicao: "Alura",
    data: "jul 2026",
    categoria: "Versionamento",
    descricao:
      "Curso online concluído em 29 de julho de 2026, com carga horária estimada em 8 horas.",
    imagem: aluraGitImg.url,
    arquivo: aluraGitPdf.url,
    link: "https://cursos.alura.com.br/certificate/73b30c1f-7823-4838-9731-1eab5bda5723",
  },
  {
    id: "alura-trilha-excel",
    titulo: "Praticando Excel",
    instituicao: "Alura",
    data: "jul 2026",
    categoria: "Planilhas",
    descricao:
      "Trilha com 6 cursos finalizados em 17 de julho de 2026, com carga horária estimada em 24 horas.",
    imagem: aluraExcelImg.url,
    arquivo: aluraExcelPdf.url,
    link: "https://cursos.alura.com.br/degree/certificate/c5aa83e7-8931-4d06-ae8f-394b441e65d2",
  },
  {
    id: "simpar-lgpd-2025",
    titulo: "LGPD 2025 – Lei Geral de Proteção de Dados",
    instituicao: "Universidade SIMPAR",
    data: "jul 2026",
    categoria: "Dados e Compliance",
    descricao:
      "Curso concluído em 9 de julho de 2026, com carga horária de 1 hora e 30 minutos. ID de validação: 14092_DxAX55M4xbbkhmZ0eo1n_6961637.",
    imagem: simparLgpdImg.url,
    arquivo: simparLgpdPdf.url,
  },
  {
    id: "simpar-direcao-preventiva",
    titulo: "Direção Preventiva",
    instituicao: "Universidade SIMPAR",
    data: "jul 2026",
    categoria: "Segurança",
    descricao: "Curso concluído em 9 de julho de 2026, com carga horária de 1 hora.",
    imagem: simparDirecaoImg.url,
    arquivo: simparDirecaoPdf.url,
  },
  {
    id: "simplifica-power-excel-express",
    titulo: "Power Excel Express",
    instituicao: "Simplifica Treinamentos",
    data: "fev 2025",
    categoria: "Planilhas",
    descricao:
      "Curso realizado de 10 a 13 de fevereiro de 2025, com carga horária total de 10 horas.",
    imagem: simplificaPowerExcelImg.url,
    arquivo: simplificaPowerExcelPdf.url,
  },
  {
    id: "fortinet-associate-cybersecurity",
    titulo: "Fortinet Certified Associate in Cybersecurity",
    instituicao: "Fortinet Training Institute",
    data: "nov 2024",
    categoria: "Segurança",
    descricao:
      "Certificação obtida em 12 de novembro de 2024 e válida até 12 de novembro de 2026. Número de validação: 4459746686PH.",
    imagem: fortinetAssociateImg.url,
    arquivo: fortinetAssociatePdf.url,
  },
  {
    id: "fortinet-fundamentals-cybersecurity",
    titulo: "Fortinet Certified Fundamentals in Cybersecurity",
    instituicao: "Fortinet Training Institute",
    data: "nov 2024",
    categoria: "Segurança",
    descricao:
      "Certificação obtida em 13 de novembro de 2024 e válida até 13 de novembro de 2026. Número de validação: 6594775181PH.",
    imagem: fortinetFundamentalsImg.url,
    arquivo: fortinetFundamentalsPdf.url,
  },
  {
    id: "fortinet-fgate-operator",
    titulo: "FCA - FortiGate 7.4 Operator Self-Paced",
    instituicao: "Fortinet Training Institute",
    data: "nov 2024",
    categoria: "Segurança",
    descricao: "Curso autoinstrucional concluído em 12 de novembro de 2024.",
    imagem: fortinetFgateOperatorImg.url,
    arquivo: fortinetFgateOperatorPdf.url,
  },
  {
    id: "fortinet-technical-introduction",
    titulo: "FCF - Technical Introduction to Cybersecurity 1.0 Self-Paced",
    instituicao: "Fortinet Training Institute",
    data: "nov 2024",
    categoria: "Segurança",
    descricao: "Curso autoinstrucional concluído em 12 de novembro de 2024.",
    imagem: fortinetTechIntroImg.url,
    arquivo: fortinetTechIntroPdf.url,
  },
  {
    id: "fortinet-threat-landscape",
    titulo: "FCF - Introduction to the Threat Landscape 2.0 Self-Paced",
    instituicao: "Fortinet Training Institute",
    data: "nov 2024",
    categoria: "Segurança",
    descricao: "Curso autoinstrucional concluído em 13 de novembro de 2024.",
    imagem: fortinetThreatLandscapeImg.url,
    arquivo: fortinetThreatLandscapePdf.url,
  },
  {
    id: "fortinet-networking-fundamentals",
    titulo: "Fortinet Networking Fundamentals",
    instituicao: "Fortinet Training Institute",
    data: "nov 2024",
    categoria: "Redes",
    descricao: "Curso autoinstrucional concluído em 10 de novembro de 2024.",
    imagem: fortinetNetworkingImg.url,
    arquivo: fortinetNetworkingPdf.url,
  },
  {
    id: "fortinet-getting-started",
    titulo: "FCF - Getting Started in Cybersecurity 2.0 Self-Paced",
    instituicao: "Fortinet Training Institute",
    data: "out 2024",
    categoria: "Segurança",
    descricao: "Curso autoinstrucional concluído em 9 de outubro de 2024.",
    imagem: fortinetGettingStartedImg.url,
    arquivo: fortinetGettingStartedPdf.url,
  },
];
