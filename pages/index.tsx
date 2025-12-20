import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>Contrata.AI — Crie seu currículo em 60 segundos</title>
        <meta
          name="description"
          content="Mais de 4.000 currículos aprovados em 2025. Crie o seu com IA em minutos."
        />
      </Head>

      {/* HERO */}
      <section className="fade-in max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          {/* 🔥 GATILHO ANIMADO */}
          <div className="w-full bg-indigo-600 overflow-hidden rounded-md mb-4">
            <div className="whitespace-nowrap animate-marquee py-2 text-white text-sm font-semibold tracking-wide">
              <span className="mx-8">
                🚀 Mais de 4.000 currículos aprovados em 2025
              </span>
              <span className="mx-8">
                🇧🇷 Brasil • 🇵🇹 Portugal
              </span>
              <span className="mx-8">
                ⚡ Criado com IA profissional
              </span>
            </div>
          </div>

          {/* TÍTULO ESTÁTICO (MANTIDO) */}
          <h1 className="text-4xl font-bold mb-4 text-slate-900">
            Crie seu currículo perfeito em{" "}
            <span className="text-indigo-600">60 segundos</span>
          </h1>

          <p className="text-slate-600 mb-6 text-lg">
            IA profissional para transformar suas experiências em um currículo
            moderno, aprovado por recrutadores no Brasil e em Portugal.
          </p>

          <div className="flex flex-wrap gap-4">
<Link
  href="/editor"
  className="px-6 py-3 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700"
>
  Começar agora
  <p className="mt-3 text-xs text-slate-400">
  🔒 Pagamento seguro • Acesso imediato • Sem mensalidade
</p>

</Link>

            <a
              href="#depoimentos"
              className="px-6 py-3 text-indigo-600 hover:underline"
            >
              Veja os depoimentos ↓
            </a>
          </div>
        </div>

        {/* IMAGEM HERO */}
        <div className="flex justify-center">
          <img
            src="/hero-photo.jpg"
            alt="Pessoa feliz segurando currículo aprovado"
            className="max-w-md w-full rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* FAIXA ANIMADA SECUNDÁRIA */}
      <div className="w-full bg-indigo-600 overflow-hidden">
        <div className="whitespace-nowrap animate-marquee py-3 text-white text-sm font-semibold tracking-wide">
          <span className="mx-8">💼 Usado por candidatos reais</span>
          <span className="mx-8">📄 Currículos aprovados por recrutadores</span>
          <span className="mx-8">⚡ Pronto em minutos</span>
        </div>
      </div>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" className="bg-slate-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
            O que dizem nossos usuários
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                nome: "Ana Paula",
                foto: "/testimonials/ana-paula.jpg",
                texto:
                  "O currículo ficou incrível. Fui chamada para entrevista em poucos dias.",
              },
              {
                nome: "Diogo",
                foto: "/testimonials/diogo.jpg",
                texto:
                  "Nunca tinha conseguido montar algo tão profissional sozinho.",
              },
              {
                nome: "Beatriz",
                foto: "/testimonials/beatriz.jpg",
                texto:
                  "Simples, rápido e muito melhor do que qualquer modelo gratuito.",
              },
              {
                nome: "João",
                foto: "/testimonials/joao.jpg",
                texto:
                  "Usei para Portugal e funcionou perfeitamente no formato Europass.",
              },
              {
                nome: "Juliana",
                foto: "/testimonials/juliana.jpg",
                texto:
                  "Economizei tempo e o resultado foi melhor do que eu esperava.",
              },
              {
                nome: "Rafael",
                foto: "/testimonials/rafael.jpg",
                texto:
                  "Vale cada centavo. Me senti muito mais confiante enviando meu currículo.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow text-center"
              >
                <img
                  src={item.foto}
                  alt={item.nome}
                  className="w-20 h-20 mx-auto rounded-full object-cover mb-4"
                />
                <p className="text-slate-600 mb-3">“{item.texto}”</p>
                <strong className="text-slate-800">{item.nome}</strong>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/editor"
              className="px-8 py-4 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700 text-lg"
            >
              Criar meu currículo agora
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
<footer className="py-6 text-center text-sm text-slate-500">
  © 2025 Contrata.AI ·{" "}
  <Link href="/privacy" className="hover:underline">
    Política de Privacidade
  </Link>{" "}
  ·{" "}
  <Link href="/terms" className="hover:underline">
    Termos de Uso
  </Link>
  <div className="mt-2">
    Suporte:{" "}
    <a
      href="mailto:suporte@contrataai.com"
      className="hover:underline"
    >
      contrataiptbr@gmail.com
    </a>
  </div>
</footer>

    </>
  );
}
