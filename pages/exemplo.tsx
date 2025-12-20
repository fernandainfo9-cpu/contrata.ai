import Head from "next/head";
import Link from "next/link";
import { useState } from "react";

type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
};

type ResumeData = {
  countryLabel: string;
  location: string;
  title: string;
  summary: string;
  experiences: Experience[];
  skills: string[];
  education: {
    title: string;
    institution: string;
    period: string;
  }[];
};

const resumeBR: ResumeData = {
  countryLabel: "Brasil",
  location: "Campinas, SP · Brasil",
  title: "Assistente de Logística",
  summary:
    "Profissional de logística com experiência em operação de armazém, controle de estoque e expedição. Focado em organização, pontualidade e colaboração com a equipa para garantir processos eficientes e redução de erros.",
  experiences: [
    {
      role: "Assistente de Logística",
      company: "Translog Brasil",
      period: "2021 – 2024",
      location: "Campinas, SP",
      bullets: [
        "Organizava recebimento, conferência e armazenamento de mercadorias diariamente.",
        "Apoiava o controlo de estoque, reduzindo divergências em inventário anual.",
        "Realizava separação (picking) e preparação de pedidos para expedição.",
        "Colaborava com a equipa de transporte para cumprir prazos de entrega.",
      ],
    },
    {
      role: "Auxiliar de Armazém",
      company: "Distribuidora Alfa",
      period: "2019 – 2021",
      location: "Campinas, SP",
      bullets: [
        "Auxiliava na carga e descarga de mercadorias em ambiente de alto volume.",
        "Realizava organização física de produtos para facilitar localização.",
        "Contribuía para manutenção da limpeza e segurança do armazém.",
      ],
    },
  ],
  skills: [
    "Operação de armazém",
    "Controle de estoque",
    "Picking e packing",
    "Recebimento e expedição",
    "Trabalho em equipa",
    "Pontualidade e organização",
  ],
  education: [
    {
      title: "Ensino Médio Completo",
      institution: "Escola Estadual",
      period: "Concluído",
    },
  ],
};

const resumePT: ResumeData = {
  countryLabel: "Portugal",
  location: "Lisboa · Portugal",
  title: "Assistente de Logística",
  summary:
    "Profissional de logística com experiência em armazém, preparação de encomendas e apoio à equipa de operações. Habituado a ambientes dinâmicos, com foco em rigor, segurança e cumprimento de prazos.",
  experiences: [
    {
      role: "Assistente de Logística",
      company: "Operador Logístico Atlântico",
      period: "2021 – 2024",
      location: "Lisboa",
      bullets: [
        "Apoio nas operações diárias de armazém, incluindo receção e expedição de mercadorias.",
        "Realização de picking e preparação de encomendas de acordo com guias de transporte.",
        "Colaboração com a equipa na contagem de stock e inventários periódicos.",
        "Cumprimento de normas de segurança e procedimentos internos da empresa.",
      ],
    },
    {
      role: "Colaborador de Armazém",
      company: "Distribuidora Central",
      period: "2019 – 2021",
      location: "Lisboa",
      bullets: [
        "Organização de produtos em estantes e zonas de picking para facilitar o fluxo de trabalho.",
        "Apoio na carga e descarga de mercadorias em cais de receção.",
        "Verificação visual de avarias e comunicação de não conformidades à chefia.",
      ],
    },
  ],
  skills: [
    "Operações de armazém",
    "Receção e expedição",
    "Preparação de encomendas",
    "Controlo de stock",
    "Trabalho em equipa",
    "Cumprimento de prazos",
  ],
  education: [
    {
      title: "Ensino Secundário",
      institution: "Escola Secundária",
      period: "Concluído",
    },
  ],
};

export default function ExemploPage() {
  const [locale, setLocale] = useState<"br" | "pt">("br");

  const resume = locale === "br" ? resumeBR : resumePT;

  const titleCountry =
    locale === "br" ? "Exemplo de currículo para o Brasil" : "Exemplo de currículo para Portugal";

  return (
    <>
      <Head>
        <title>Exemplo de Currículo – Contrata.AI</title>
        <meta
          name="description"
          content="Exemplo de currículo pronto gerado com o Contrata.AI, em formatos para Brasil e Portugal."
        />
        <meta name="robots" content="noindex" />
      </Head>

      <main className="min-h-screen bg-slate-50 text-slate-900 py-10 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Topo com ações */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold">{titleCountry}</h1>
              <p className="text-sm text-slate-600">
                Veja abaixo um currículo completo pronto para impressão. Use como referência
                antes de criar o seu com o Contrata.AI.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLocale("br")}
                className={`px-3 py-2 text-xs rounded-md border ${
                  locale === "br"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-800 border-slate-300"
                }`}
              >
                🇧🇷 Brasil
              </button>
              <button
                type="button"
                onClick={() => setLocale("pt")}
                className={`px-3 py-2 text-xs rounded-md border ${
                  locale === "pt"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-slate-800 border-slate-300"
                }`}
              >
                🇵🇹 Portugal
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-2 text-xs rounded-md bg-slate-800 text-white"
              >
                Imprimir / Salvar PDF
              </button>
              <Link
                href="/editor"
                className="px-3 py-2 text-xs rounded-md bg-indigo-600 text-white font-semibold"
              >
                Criar meu currículo agora
              </Link>
            </div>
          </div>

          {/* Layout estilo Europass simplificado */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 print:shadow-none print:border-none">
            {/* Cabeçalho */}
            <header className="border-b border-slate-200 pb-3 mb-4">
              <h2 className="text-2xl font-bold">Alex Costa</h2>
              <p className="text-sm text-slate-700">
                {resume.location} · alex.costa@email.com · +351 91 000 0000
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Perfil: {resume.title} · {resume.countryLabel}
              </p>
            </header>

            {/* Resumo / Perfil */}
            <section className="mb-4">
              <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-200 pb-1">
                {locale === "pt" ? "Perfil" : "Resumo profissional"}
              </h3>
              <p className="mt-2 text-sm text-slate-700">{resume.summary}</p>
            </section>

            {/* Experiência profissional */}
            <section className="mb-4">
              <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-200 pb-1">
                Experiência profissional
              </h3>
              <div className="mt-2 space-y-3">
                {resume.experiences.map((exp, i) => (
                  <div key={i}>
                    <div className="flex flex-wrap justify-between text-sm font-semibold text-slate-900">
                      <span>
                        {exp.role} · {exp.company}
                      </span>
                      <span className="text-slate-600">
                        {exp.period} · {exp.location}
                      </span>
                    </div>
                    <ul className="mt-1 ml-5 list-disc text-sm text-slate-700 space-y-1">
                      {exp.bullets.map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Competências / Skills */}
            <section className="mb-4">
              <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-200 pb-1">
                Competências
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {resume.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-slate-50 border border-slate-200 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Formação */}
            <section>
              <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-200 pb-1">
                Formação
              </h3>
              <div className="mt-2 space-y-1">
                {resume.education.map((edu, i) => (
                  <div key={i}>
                    <p className="text-sm text-slate-900">{edu.title}</p>
                    <p className="text-xs text-slate-600">
                      {edu.institution} · {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
