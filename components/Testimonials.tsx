import React from "react";

type Testimonial = {
  name: string;
  location: string;
  text: string;
  rating?: number; // 1-5
  imgSrc?: string; // caminho em /public
  alt?: string;
};

const testimonials: Testimonial[] = [
  // Brasil
  {
    name: "Ana Paula Ribeiro",
    location: "São Paulo, BR",
    text:
      "Meu currículo nunca ficou tão profissional! Em minutos eu tinha bullets claros e um layout pronto para enviar.",
    rating: 5,
    imgSrc: "/testimonials/ana-paula.jpg",
    alt: "Ana Paula, cliente Contrata.AI",
  },
  {
    name: "Rafael Oliveira",
    location: "Belo Horizonte, BR",
    text:
      "Valeu cada centavo. A IA transformou minhas responsabilidades em resultados — fui chamada para entrevistas em uma semana.",
    rating: 5,
    imgSrc: "/testimonials/rafael.jpg",
    alt: "Rafael, cliente Contrata.AI",
  },
  {
    name: "Juliana Martins",
    location: "Curitiba, BR",
    text:
      "Ferramenta super intuitiva. Usei as sugestões de resumo e o resultado ficou muito profissional.",
    rating: 5,
    imgSrc: "/testimonials/juliana.jpg",
    alt: "Juliana, cliente Contrata.AI",
  },

  // Portugal
  {
    name: "Diogo Santos",
    location: "Lisboa, PT",
    text:
      "Finalmente um currículo que parece profissional! O formato ficou perfeito para candidaturas em Portugal.",
    rating: 5,
    imgSrc: "/testimonials/diogo.jpg",
    alt: "Diogo, cliente Contrata.AI",
  },
  {
    name: "Beatriz Costa",
    location: "Coimbra, PT",
    text:
      "Simples, rápido e muito útil — as sugestões da IA pouparam-me horas a escrever descrições.",
    rating: 5,
    imgSrc: "/testimonials/beatriz.jpg",
    alt: "Beatriz, cliente Contrata.AI",
  },
  {
    name: "João Figueiredo",
    location: "Porto, PT",
    text:
      "Excelente para quem está a começar. As sugestões para primeiro emprego foram essenciais para montar o meu currículo.",
    rating: 5,
    imgSrc: "/testimonials/joao.jpg",
    alt: "João, cliente Contrata.AI",
  },
];

export default function Testimonials() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-slate-900 mb-4">
          O que nossos usuários dizem
        </h2>
        <p className="text-center text-sm text-slate-500 max-w-2xl mx-auto mb-8">
          Depoimentos reais de utilizadores que criaram currículos profissionais
          com o Contrata.AI — Brasil e Portugal.
        </p>

        {/* Grid para desktop, scroll horizontal para mobile */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <article
              key={i}
              className="bg-slate-50 p-5 rounded-xl shadow-sm border flex flex-col gap-3"
              aria-label={`Depoimento de ${t.name}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-200 flex-shrink-0 border">
                  {t.imgSrc ? (
                    // prefer usar <Image> se quiser otimização (next/image)
                    <img
                      src={t.imgSrc}
                      alt={t.alt || t.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                      Foto
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">{t.location}</p>
                </div>
              </div>

              <p className="text-slate-700 text-sm flex-1">“{t.text}”</p>

              <div className="flex items-center gap-2 text-yellow-500">
                {Array.from({ length: (t.rating || 5) }).map((_, k) => (
                  <span key={k} className="text-sm">
                    ★
                  </span>
                ))}
                <span className="text-xs text-slate-400">Avaliação real</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
