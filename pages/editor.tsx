import Head from "next/head";
import ResumeEditor from "../components/ResumeEditor";

export default function EditorPage() {
  return (
    <>
      <Head>
        <title>Contrata.AI – Montar currículo</title>
        <meta
          name="description"
          content="Monte seu currículo profissional em poucos minutos com apoio de IA, pronto para Brasil e Portugal."
        />
      </Head>

      <main className="min-h-screen bg-slate-100 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <header className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
              Contrata.AI · Editor de currículo
            </p>
            <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900">
              Preencha seus dados e gere um currículo pronto para impressão
            </h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Use os campos abaixo, as sugestões de IA para resumo e
              experiências, e finalize com um currículo pronto para enviar
              para empresas no Brasil ou em Portugal.
            </p>
          </header>

          <ResumeEditor />
        </div>
      </main>
    </>
  );
}
