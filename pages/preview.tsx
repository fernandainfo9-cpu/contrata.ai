import { useRouter } from "next/router";
import ResumePreview from "../components/ResumePreview";

export default function PreviewPage() {
  const router = useRouter();
  const { data } = router.query;

  if (!data || typeof data !== "string") {
    return null;
  }

  let decodedData;

  try {
    decodedData = JSON.parse(
      decodeURIComponent(atob(data))
    );
  } catch (error) {
    console.error("Erro ao decodificar currículo:", error);
    return (
      <div className="max-w-3xl mx-auto py-12 px-6">
        <h1 className="text-2xl font-bold mb-4">
          Erro ao carregar o currículo
        </h1>
        <p>Volte e gere o currículo novamente.</p>
      </div>
    );
  }

  return (
    <>
      {/* ESTILOS DE IMPRESSÃO A4 */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }

          body {
            margin: 0;
            padding: 0;
            background: white;
          }

          .print-hidden {
            display: none !important;
          }

          .resume-container {
            width: 100%;
            max-width: 100%;
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }
        }
      `}</style>

      <div className="max-w-4xl mx-auto py-10 px-6 resume-container">
        {/* BOTÕES (NÃO APARECEM NA IMPRESSÃO) */}
        <div className="flex justify-end gap-3 mb-6 print-hidden">
          <button
            onClick={() => window.print()}
            className="px-5 py-2 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700"
          >
            Imprimir / Baixar PDF
          </button>

          <button
            onClick={() => router.back()}
            className="px-5 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300"
          >
            Voltar ao editor
          </button>
        </div>

        {/* CURRÍCULO */}
        <ResumePreview {...decodedData} />
      </div>
    </>
  );
}
