import React from "react";

type Experience = {
  role: string;
  company: string;
  description: string;
  bullets?: string[];
};

type Education = {
  title: string;
  institution: string;
  period: string;
};

type Props = {
  destination: "br" | "pt";
  name: string;
  email: string;
  location: string;
  summary: string;
  skills: string[];
  experiences: Experience[];
  education?: Education[];
  photoUrl?: string;
  phone?: string;
  dob?: string;
};

const ResumePreview: React.FC<Props> = ({
  destination,
  name,
  email,
  location,
  summary,
  skills,
  experiences,
  education = [],
  photoUrl,
  phone,
  dob,
}) => {
  const isPT = destination === "pt";

  const sectionTitleClass =
    "text-xs font-semibold text-slate-800 border-b border-slate-200 pb-1 uppercase tracking-wide";

  const labelResumo = isPT ? "Perfil" : "Resumo profissional";
  const labelExperience = "Experiência profissional";
  const labelSkills = "Competências";
  const labelEducation = "Formação";

  const hasEducation = education.some(
    (e) => e.title || e.institution || e.period
  );

  return (
    <div className="h-full overflow-auto bg-slate-50">
      <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        {/* Cabeçalho com foto ao lado */}
        <header className="grid grid-cols-[1fr,110px] gap-4 border-b border-slate-200 pb-4 mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 leading-snug">
              {name || "Seu nome aqui"}
            </h2>
            <p className="text-sm text-slate-700">
              {location ||
                (isPT ? "Localização · Portugal" : "Localização · Brasil")}
            </p>
            <p className="text-sm text-slate-600">
              {email || "email@exemplo.com"}
            </p>
            <p className="text-sm text-slate-600">
              {phone ||
                (isPT ? "Contacto telefónico" : "Contato telefônico")}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {dob
                ? `${isPT ? "Data de nascimento" : "Data de nascimento"}: ${
                    dob
                  }`
                : isPT
                ? "Adicione a sua data de nascimento no editor."
                : "Adicione sua data de nascimento no editor."}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              {isPT
                ? "Currículo em formato inspirado no Europass · Contrata.AI"
                : "Currículo profissional · Contrata.AI"}
            </p>
          </div>
          <div className="w-[110px] h-[110px] rounded-md overflow-hidden bg-slate-200 flex items-center justify-center border border-slate-300">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt="Foto do candidato"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-[10px] text-slate-500 text-center px-1">
                A foto aparecerá aqui
              </span>
            )}
          </div>
        </header>

        {/* Resumo */}
        <section className="mb-5">
          <h3 className={sectionTitleClass}>{labelResumo}</h3>
          <p className="mt-2 text-sm text-slate-700 whitespace-pre-line">
            {summary ||
              (isPT
                ? "Escreva um breve resumo sobre a sua experiência, pontos fortes e objetivos profissionais."
                : "Escreva um breve resumo sobre sua experiência, pontos fortes e objetivos profissionais.")}
          </p>
        </section>

        {/* Experiências */}
        <section className="mb-5">
          <h3 className={sectionTitleClass}>{labelExperience}</h3>
          <div className="mt-2 space-y-3">
            {experiences && experiences.length > 0 ? (
              experiences.map((exp, i) => (
                <div key={i}>
                  <p className="text-sm font-semibold text-slate-900">
                    {exp.role || "Cargo"} · {exp.company || "Empresa"}
                  </p>
                  {exp.bullets && exp.bullets.length > 0 ? (
                    <ul className="mt-1 ml-5 list-disc text-sm text-slate-700 space-y-1">
                      {exp.bullets.map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  ) : exp.description ? (
                    <p className="mt-1 text-sm text-slate-700">
                      {exp.description}
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-slate-400">
                      Use o botão “Gerar com IA” para transformar a descrição
                      em bullets fortes.
                    </p>
                  )}
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400">
                Adicione suas experiências profissionais no painel ao lado.
              </p>
            )}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-5">
          <h3 className={sectionTitleClass}>{labelSkills}</h3>
          {skills && skills.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 bg-slate-50 border border-slate-200 rounded-full shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-slate-400">
              Adicione competências (skills) para destacar seus pontos fortes.
            </p>
          )}
        </section>

        {/* Formação */}
        <section>
          <h3 className={sectionTitleClass}>{labelEducation}</h3>
          {hasEducation ? (
            <div className="mt-2 space-y-1">
              {education.map((edu, i) => (
                <div key={i}>
                  <p className="text-sm text-slate-900">
                    {edu.title || "Curso / Formação"}
                  </p>
                  <p className="text-xs text-slate-600">
                    {edu.institution || "Instituição"} ·{" "}
                    {edu.period || (isPT ? "Situação" : "Situação")}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-700">
              {isPT
                ? "Adicione o seu nível de escolaridade e cursos relevantes no painel ao lado."
                : "Adicione seu nível de escolaridade e cursos relevantes no painel ao lado."}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default ResumePreview;
