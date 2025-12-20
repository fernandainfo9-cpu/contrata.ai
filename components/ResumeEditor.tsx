// FIX: inputs usam bg-white e text-gray-800 para evitar fundo escuro/autofill.

"use client";

import React, { useState } from "react";
import { useRouter } from "next/router";
import ResumePreview from "./ResumePreview";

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

const INPUT_CLASS =
  "w-full border border-gray-200 bg-white text-gray-800 placeholder-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300";

export default function ResumeEditor() {
  const router = useRouter();

  const [destination, setDestination] = useState<"br" | "pt">("br");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [experiences, setExperiences] = useState<Experience[]>([
    { role: "", company: "", description: "", bullets: [] },
  ]);
  const [education, setEducation] = useState<Education>({
    title: "",
    institution: "",
    period: "",
  });

  const [photoPreview, setPhotoPreview] = useState<string | undefined>(
    undefined
  );

  const [loadingIndex, setLoadingIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Sugestões prontas de resumo profissional
  const [summarySuggestions, setSummarySuggestions] = useState<string[]>([]);

  // Sugestões de skills
  const [skillSuggestions, setSkillSuggestions] = useState<string[]>([]);
  const [selectedArea, setSelectedArea] = useState<string>("");

  const parsedSkills = skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  function updateExperience(index: number, patch: Partial<Experience>) {
    setExperiences((prev) =>
      prev.map((exp, i) => (i === index ? { ...exp, ...patch } : exp))
    );
  }

  function addExperience() {
    setExperiences((prev) => [
      ...prev,
      { role: "", company: "", description: "", bullets: [] },
    ]);
  }

  function removeExperience(index: number) {
    if (experiences.length === 1) return;
    setExperiences((prev) => prev.filter((_, i) => i !== index));
  }

  async function generateBullets(index: number) {
    const exp = experiences[index];
    setLoadingIndex(index);
    setError(null);
    try {
      const resp = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          job_title: exp.role,
          job_description: exp.description,
          language: destination === "pt" ? "pt-pt" : "pt-br",
          tone: "profissional",
        }),
      });

      if (!resp.ok) {
        throw new Error("Resposta inválida da API");
      }
      const data = await resp.json();
      if (!data || !Array.isArray(data.bullets)) {
        throw new Error("Formato inesperado");
      }
      updateExperience(index, { bullets: data.bullets });
    } catch (e: any) {
      console.error(e);
      setError(
        "Não foi possível gerar com IA agora. Usando sugestões padrão temporárias."
      );
      updateExperience(index, {
        bullets: [
          "Contribuiu para resultados mensuráveis da equipa.",
          "Colaborou na melhoria de processos internos.",
          "Apoiou na entrega de tarefas com qualidade e prazos.",
        ],
      });
    } finally {
      setLoadingIndex(null);
    }
  }

  function handleDownload() {
    // validação básica dos campos obrigatórios
    if (!name || !email || !location || !phone || !dob) {
      setError(
        "Por favor, preencha todos os campos obrigatórios: nome, email, localização, data de nascimento e telefone/telemóvel."
      );
      return;
    }

    const resume = {
      destination,
      name,
      email,
      location,
      phone,
      dob,
      summary,
      skills: parsedSkills,
      experiences,
      education:
        education.title || education.institution || education.period
          ? [education]
          : [],
      photoUrl: photoPreview || "",
    };

const json = JSON.stringify(resume);
const b64 = btoa(encodeURIComponent(json));
router.push(`/preview?data=${b64}`);

  }

  function handleAddSkillFromSuggestion(skill: string) {
    const alreadyExists = parsedSkills.some(
      (s) => s.toLowerCase() === skill.toLowerCase()
    );
    if (!alreadyExists) {
      const updated = [...parsedSkills, skill];
      setSkills(updated.join(", "));
    }
  }

  function handleRemoveSkill(skillToRemove: string) {
    const updated = parsedSkills.filter(
      (s) => s.toLowerCase() !== skillToRemove.toLowerCase()
    );
    setSkills(updated.join(", "));
  }

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  }

  function handleRemovePhoto() {
    setPhotoPreview(undefined);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* LADO ESQUERDO – FORMULÁRIO */}
      <section className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">
            Monte seu currículo com o Contrata.AI
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Preencha os campos na ordem abaixo. Use as sugestões para ganhar
            tempo e deixar tudo mais profissional.
          </p>
        </div>

        {/* PASSO 1 – DESTINO */}
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            1. Destino da vaga
          </h3>
          <p className="text-xs text-slate-500 mb-2">
            Isso ajusta o estilo de linguagem para Brasil ou Portugal.
          </p>
          <div className="flex gap-4 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={destination === "br"}
                onChange={() => setDestination("br")}
              />
              Brasil
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={destination === "pt"}
                onChange={() => setDestination("pt")}
              />
              Portugal (formato inspirado no Europass)
            </label>
          </div>
        </div>

        {/* PASSO 2 – DADOS PESSOAIS + FOTO */}
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              2. Dados pessoais e foto
            </h3>
            <p className="text-xs text-slate-500">
              Campos marcados com * são obrigatórios. A foto é opcional, mas
              ajuda bastante em candidaturas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[2.2fr,1fr] gap-6 items-start">
            {/* Dados pessoais organizados em linhas */}
            <div className="space-y-3">
              {/* Linha 1: Nome + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 whitespace-nowrap">
                    Nome completo *
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 whitespace-nowrap">
                    Email *
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                  />
                </div>
              </div>

              {/* Linha 2: Localização + Telefone/Contacto */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 whitespace-nowrap">
                    Localização *
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={
                      destination === "pt"
                        ? "Lisboa, Porto, Braga..."
                        : "São Paulo, Fortaleza..."
                    }
                  />
                </div>
<div>
  <label className="text-sm font-medium text-slate-700 whitespace-nowrap">
    {destination === "pt" ? "Contacto telefónico *" : "Telefone *"}
  </label>
  <input
    className={INPUT_CLASS}
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    placeholder="+55 (11) 99999-9999"
    type="tel"
  />
</div>

              </div>

              {/* Linha 3: Data de nascimento */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 whitespace-nowrap">
                    Data de nascimento *
                  </label>
                  <input
                    className={INPUT_CLASS}
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    type="date"
                  />
                </div>
                <div className="hidden md:block" />
              </div>
            </div>

            {/* Foto */}
            <div>
              <label className="text-sm font-medium text-slate-700">
                Foto (opcional)
              </label>
              <p className="text-[11px] text-slate-500 mb-1">
                Use uma foto nítida, de frente, com fundo neutro.
              </p>
              <div className="mt-1 flex flex-col gap-2">
                <div className="w-[110px] h-[110px] rounded-md overflow-hidden bg-slate-200 flex items-center justify-center border border-slate-300">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Pré-visualização da foto"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[10px] text-slate-500 text-center px-1">
                      A foto aparecerá aqui
                    </span>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="text-xs text-slate-700"
                />
                {photoPreview && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="text-xs text-red-500 hover:underline self-start"
                  >
                    Remover foto
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* PASSO 3 – SKILLS */}
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              3. Competências (skills)
            </h3>
            <p className="text-xs text-slate-500">
              Liste o que você sabe fazer. Use as sugestões para não esquecer
              nada importante.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Skills (separadas por vírgula)
            </label>
            <input
              className={INPUT_CLASS}
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="Atendimento, Excel, Inglês..."
            />

            {/* Sugestões de skills */}
            <div className="mt-2 flex flex-wrap gap-2 items-center">
              <button
                type="button"
                onClick={() =>
                  setSkillSuggestions(
                    getGeneralSkillsSuggestions(destination)
                  )
                }
                className="px-3 py-2 rounded-md bg-indigo-600 text-white text-xs shadow hover:bg-indigo-700"
              >
                ✨ Ver sugestões gerais
              </button>

              <select
                className="text-xs border border-slate-300 rounded-md px-2 py-2 bg-white text-slate-800"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
              >
                <option value="">Área de interesse</option>
                <option value="logistica">Logística / Armazém</option>
                <option value="varejo">Varejo & Loja</option>
                <option value="restaurante">Restaurante & Cafés</option>
                <option value="hotelaria">Hotelaria & Turismo</option>
                <option value="limpeza">Limpeza & Serviços Gerais</option>
                <option value="producao">Produção / Fábrica</option>
                <option value="callcenter">Atendimento / Call center</option>
                <option value="administrativo">
                  Administrativo / Escritório
                </option>
              </select>

              <button
                type="button"
                onClick={() => {
                  if (!selectedArea) return;
                  setSkillSuggestions(
                    getAreaSkillsSuggestions(destination, selectedArea)
                  );
                }}
                className="px-3 py-2 rounded-md bg-emerald-600 text-white text-xs shadow hover:bg-emerald-700"
              >
                🎯 Ver skills da área
              </button>
            </div>

            {/* Lista de skills sugeridas para adicionar */}
            {skillSuggestions.length > 0 && (
              <>
                <p className="mt-2 text-xs text-slate-500">
                  Clique em uma skill abaixo para adicionar à lista.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {skillSuggestions.map((skill, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAddSkillFromSuggestion(skill)}
                      className="text-xs px-3 py-1 bg-slate-50 border border-slate-200 rounded-full hover:bg-slate-100"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* Skills atuais com opção de remover */}
            {parsedSkills.length > 0 && (
              <>
                <p className="mt-3 text-xs text-slate-500">
                  Skills adicionadas (clique para remover):
                </p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {parsedSkills.map((skill, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-xs px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-full hover:bg-red-50 hover:border-red-300 hover:text-red-600"
                    >
                      {skill} ✕
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* PASSO 4 – RESUMO PROFISSIONAL */}
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              4. Resumo profissional
            </h3>
            <p className="text-xs text-slate-500">
              Se não souber o que escrever, use as sugestões prontas ou a opção
              de primeiro emprego.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Resumo profissional
            </label>
            <textarea
              className={INPUT_CLASS + " h-24"}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Descreva sua experiência e objetivos."
            />

            <div className="mt-2 flex flex-wrap gap-2 items-center">
              <button
                type="button"
                onClick={() =>
                  setSummarySuggestions(getSummarySuggestions(destination))
                }
                className="px-3 py-2 rounded-md bg-indigo-600 text-white text-xs shadow hover:bg-indigo-700"
              >
                ✨ Ver sugestões prontas
              </button>

              <button
                type="button"
                onClick={() =>
                  setSummarySuggestions(getFirstJobSuggestions(destination))
                }
                className="px-3 py-2 rounded-md bg-green-600 text-white text-xs shadow hover:bg-green-700"
              >
                🌱 Primeiro emprego
              </button>

              {summarySuggestions.length > 0 && (
                <span className="text-xs text-slate-500">
                  Clique em uma sugestão abaixo para preencher automaticamente.
                </span>
              )}
            </div>

            {summarySuggestions.length > 0 && (
              <div className="mt-3 space-y-2">
                {summarySuggestions.map((text, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="w-full text-left text-xs p-3 bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100"
                    onClick={() => setSummary(text)}
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* PASSO 5 – FORMAÇÃO */}
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              5. Formação
            </h3>
            <p className="text-xs text-slate-500">
              Coloque seu nível de escolaridade e, se tiver, cursos relevantes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-700">
                Curso / Nível de escolaridade
              </label>
              <input
                className={INPUT_CLASS}
                value={education.title}
                onChange={(e) =>
                  setEducation((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                placeholder={
                  destination === "pt"
                    ? "Ensino Secundário / Curso Profissional"
                    : "Ensino Médio / Curso Técnico"
                }
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-700">
                Instituição
              </label>
              <input
                className={INPUT_CLASS}
                value={education.institution}
                onChange={(e) =>
                  setEducation((prev) => ({
                    ...prev,
                    institution: e.target.value,
                  }))
                }
                placeholder="Nome da escola / instituição"
              />
            </div>
          </div>
          <div className="mt-2 max-w-xs">
            <label className="text-xs font-medium text-slate-700">
              Período / Situação
            </label>
            <input
              className={INPUT_CLASS}
              value={education.period}
              onChange={(e) =>
                setEducation((prev) => ({
                  ...prev,
                  period: e.target.value,
                }))
              }
              placeholder={
                destination === "pt"
                  ? "Concluído · 2022 / Em curso"
                  : "Concluído · 2022 / Cursando"
              }
            />
          </div>
        </div>

        {/* PASSO 6 – EXPERIÊNCIAS */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                6. Experiências profissionais
              </h3>
              <p className="text-xs text-slate-500">
                Preencha cargo, empresa e descrição. Use o botão de IA para
                transformar em bullets fortes.
              </p>
            </div>
            <button
              type="button"
              onClick={addExperience}
              className="text-sm text-indigo-600 hover:underline"
            >
              + Adicionar experiência
            </button>
          </div>

          <div className="space-y-4">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="border border-slate-100 rounded-lg p-4 bg-slate-50"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-slate-700">
                      Cargo
                    </label>
                    <input
                      className={INPUT_CLASS}
                      value={exp.role}
                      onChange={(e) =>
                        updateExperience(idx, { role: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-700">
                      Empresa
                    </label>
                    <input
                      className={INPUT_CLASS}
                      value={exp.company}
                      onChange={(e) =>
                        updateExperience(idx, { company: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="mt-2">
                  <label className="text-xs font-medium text-slate-700">
                    Descrição
                  </label>
                  <textarea
                    className={INPUT_CLASS + " h-20"}
                    value={exp.description}
                    onChange={(e) =>
                      updateExperience(idx, {
                        description: e.target.value,
                      })
                    }
                    placeholder="Explique responsabilidades e resultados."
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-2 items-center">
                  <button
                    type="button"
                    onClick={() => generateBullets(idx)}
                    disabled={loadingIndex !== null}
                    className="px-3 py-2 rounded-md bg-indigo-600 text-white text-xs shadow hover:bg-indigo-700 disabled:opacity-70"
                  >
                    {loadingIndex === idx ? "Gerando..." : "Gerar com IA"}
                  </button>
                  {experiences.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remover
                    </button>
                  )}
                </div>

                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="mt-2 list-disc ml-5 text-sm text-slate-700 space-y-1">
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* BOTÃO FINAL */}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={handleDownload}
            className="px-6 py-3 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700"
          >
            Baixar Currículo
          </button>
        </div>

        {error && (
          <p className="mt-3 text-xs text-red-600 max-w-md">
            {error}
          </p>
        )}
      </section>

      {/* LADO DIREITO – PREVIEW */}
      <aside className="preview-panel p-6">
        <ResumePreview
          destination={destination}
          name={name}
          email={email}
          location={location}
          summary={summary}
          skills={parsedSkills}
          experiences={experiences}
          education={
            education.title ||
            education.institution ||
            education.period
              ? [education]
              : []
          }
          photoUrl={photoPreview}
          phone={phone}
          dob={dob}
        />
      </aside>
    </div>
  );
}

/** Utilidades e sugestões **/

function pickRandom<T>(items: T[], count: number): T[] {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array.slice(0, Math.min(count, array.length));
}

// Sugestões gerais para qualquer área, sorteadas a cada clique
function getSummarySuggestions(destination: "br" | "pt"): string[] {
  if (destination === "pt") {
    const base = [
      "Profissional responsável e comprometido, com facilidade em aprender novas funções e adaptar-se a diferentes ambientes de trabalho. Procuro uma oportunidade para evoluir e contribuir para os resultados da empresa.",
      "Tenho facilidade em trabalhar em equipa, comunicar com clareza e manter a organização no dia a dia. Valorizo o respeito, a pontualidade e a qualidade no serviço prestado.",
      "Sou uma pessoa dedicada, com boa capacidade de concentração e atenção ao detalhe. Gosto de cumprir prazos, seguir procedimentos e apoiar a equipa sempre que necessário.",
      "Procuro uma oportunidade para aplicar a minha experiência prática, desenvolver novas competências e construir uma trajetória profissional sólida dentro da empresa.",
      "Perfil proativo, com interesse em aprender processos novos e em colaborar na melhoria contínua do trabalho da equipa.",
      "Habituado a ambientes dinâmicos, consigo manter o foco mesmo em períodos de maior volume e pressão.",
      "Valorizo a transparência, o respeito no local de trabalho e a comunicação clara com colegas e superiores.",
      "Tenho motivação para assumir responsabilidades e crescer dentro da organização a médio e longo prazo.",
    ];
    return pickRandom(base, 4);
  }

  // Português do Brasil
  const base = [
    "Profissional responsável e comprometido, com facilidade para aprender novas funções e se adaptar a diferentes ambientes de trabalho. Busco uma oportunidade para crescer e contribuir de forma constante para os resultados da empresa.",
    "Tenho facilidade para trabalhar em equipe, me comunicar com clareza e manter a organização no dia a dia. Valorizo o respeito, a pontualidade e a qualidade no serviço prestado.",
    "Sou uma pessoa dedicada, com boa capacidade de concentração e atenção a detalhes. Gosto de cumprir prazos, seguir procedimentos e apoiar o time sempre que necessário.",
    "Busco uma oportunidade para aplicar minha experiência prática, desenvolver novas habilidades e construir uma trajetória profissional sólida dentro da empresa.",
    "Perfil proativo, com interesse em aprender processos novos e colaborar com ideias para melhorar as rotinas de trabalho.",
    "Acostumado a ambientes dinâmicos, consigo manter foco mesmo em períodos de maior movimento e pressão.",
    "Valorizo um ambiente de trabalho respeitoso, com comunicação clara e cooperação entre as pessoas.",
    "Tenho motivação para assumir novas responsabilidades e evoluir profissionalmente a médio e longo prazo.",
  ];
  return pickRandom(base, 4);
}

// Sugestões para quem está no primeiro emprego, também sorteadas
function getFirstJobSuggestions(destination: "br" | "pt"): string[] {
  if (destination === "pt") {
    const base = [
      "Sou uma pessoa dedicada e com muita vontade de aprender. Procuro a primeira oportunidade para demonstrar o meu empenho, responsabilidade e capacidade de trabalhar em equipa.",
      "Tenho interesse em integrar uma empresa onde possa iniciar a minha carreira, desenvolver competências e crescer de forma sólida ao longo do tempo.",
      "Adapto-me rapidamente a novas tarefas, gosto de seguir orientações e valorizo o cumprimento de horários, regras e objetivos definidos.",
      "Procuro uma oportunidade para ganhar experiência prática, contribuir para o dia a dia da equipa e construir um percurso profissional estável.",
      "Perfil motivado, com boa comunicação e atitude positiva perante desafios, sempre disponível para aprender e melhorar.",
      "Mesmo sem experiência formal, tenho responsabilidade com compromissos, respeito por colegas e vontade de fazer um bom trabalho.",
      "Gosto de trabalhar com pessoas, de aprender com quem tem mais experiência e de receber feedback para evoluir.",
      "Estou disponível para aprender diferentes funções e colaborar onde for necessário, sempre com postura profissional.",
    ];
    return pickRandom(base, 4);
  }

  // BR
  const base = [
    "Sou uma pessoa dedicada e com muita vontade de aprender. Busco minha primeira oportunidade profissional para mostrar meu comprometimento, responsabilidade e facilidade em trabalhar em equipe.",
    "Tenho interesse em entrar em uma empresa onde eu possa iniciar minha carreira, desenvolver habilidades e crescer de forma sólida ao longo do tempo.",
    "Aprendo rápido, gosto de seguir orientações corretas e valorizo organização, pontualidade e foco no trabalho.",
    "Procuro uma oportunidade para ganhar experiência prática, contribuir com o dia a dia da equipe e construir uma trajetória profissional estável.",
    "Perfil motivado, com boa comunicação e atitude positiva diante de desafios, sempre aberto a aprender e melhorar.",
    "Mesmo sem experiência formal, sou responsável com compromissos, respeito colegas e levo o trabalho a sério.",
    "Gosto de conviver em equipe, aprender com pessoas mais experientes e receber orientações para evoluir no dia a dia.",
    "Estou disposto(a) a aprender diferentes funções e ajudar onde for necessário, mantendo postura profissional e respeito.",
  ];
  return pickRandom(base, 4);
}

// Sugestões gerais de skills para qualquer área
function getGeneralSkillsSuggestions(destination: "br" | "pt"): string[] {
  if (destination === "pt") {
    const base = [
      "Trabalho em equipa",
      "Comunicação",
      "Organização",
      "Pontualidade",
      "Atendimento ao público",
      "Informática na ótica do utilizador",
      "Resolução de problemas",
      "Flexibilidade",
      "Responsabilidade",
      "Gestão de tempo",
    ];
    return pickRandom(base, 8);
  }

  const base = [
    "Trabalho em equipe",
    "Boa comunicação",
    "Organização",
    "Pontualidade",
    "Atendimento ao cliente",
    "Informática básica",
    "Resolução de problemas",
    "Flexibilidade",
    "Responsabilidade",
    "Gestão de tempo",
  ];
  return pickRandom(base, 8);
}

// Sugestões de skills por área
function getAreaSkillsSuggestions(
  destination: "br" | "pt",
  area: string
): string[] {
  const isPT = destination === "pt";

  if (area === "logistica") {
    const base = isPT
      ? [
          "Operações de armazém",
          "Receção e expedição de mercadorias",
          "Preparação de encomendas (picking)",
          "Controlo de stock",
          "Utilização de equipamentos de armazém",
          "Cumprimento de normas de segurança",
        ]
      : [
          "Operações de armazém",
          "Recebimento e expedição de mercadorias",
          "Separação de pedidos (picking)",
          "Controle de estoque",
          "Uso de equipamentos de armazém",
          "Cumprimento de normas de segurança",
        ];
    return base;
  }

  if (area === "varejo") {
    const base = isPT
      ? [
          "Atendimento ao cliente em loja",
          "Reposição de produtos em prateleiras",
          "Organização de exposição e vitrines",
          "Apoio em caixa",
          "Contagem de produtos",
        ]
      : [
          "Atendimento ao cliente em loja",
          "Reposição de mercadorias",
          "Organização de prateleiras e vitrines",
          "Apoio no caixa",
          "Contagem de produtos",
        ];
    return base;
  }

  if (area === "restaurante") {
    const base = isPT
      ? [
          "Atendimento de mesa e balcão",
          "Serviço ao cliente com simpatia",
          "Organização de sala e copa",
          "Cumprimento de regras de higiene",
          "Trabalho em equipa em ambiente de restauração",
        ]
      : [
          "Atendimento de mesa e balcão",
          "Atendimento cordial ao cliente",
          "Organização de salão e copa",
          "Cumprimento de normas de higiene",
          "Trabalho em equipe em restaurantes",
        ];
    return base;
  }

  if (area === "hotelaria") {
    const base = isPT
      ? [
          "Atendimento ao hóspede",
          "Check-in e check-out",
          "Informações sobre serviços e região",
          "Apoio em reservas",
          "Colaboração com equipa de limpeza e receção",
        ]
      : [
          "Atendimento ao hóspede",
          "Check-in e check-out",
          "Informações sobre serviços e região",
          "Apoio em reservas",
          "Colaboração com equipe de limpeza e recepção",
        ];
    return base;
  }

  if (area === "limpeza") {
    const base = isPT
      ? [
          "Limpeza e manutenção de espaços",
          "Utilização correta de produtos de limpeza",
          "Cumprimento de normas de higiene e segurança",
          "Organização de materiais",
        ]
      : [
          "Limpeza e conservação de ambientes",
          "Uso adequado de produtos de limpeza",
          "Cumprimento de normas de higiene e segurança",
          "Organização de materiais",
        ];
    return base;
  }

  if (area === "producao") {
    const base = isPT
      ? [
          "Trabalho em linha de produção",
          "Cumprimento de metas diárias",
          "Atenção a procedimentos de qualidade",
          "Utilização de equipamentos básicos de produção",
        ]
      : [
          "Trabalho em linha de produção",
          "Cumprimento de metas diárias",
          "Atenção a procedimentos de qualidade",
          "Operação de equipamentos básicos de produção",
        ];
    return base;
  }

  if (area === "callcenter") {
    const base = isPT
      ? [
          "Atendimento telefónico ao cliente",
          "Registo de informações em sistema",
          "Escuta ativa",
          "Resolução de reclamações",
          "Cumprimento de scripts e procedimentos",
        ]
      : [
          "Atendimento telefônico ao cliente",
          "Registro de informações em sistema",
          "Escuta ativa",
          "Resolução de reclamações",
          "Cumprimento de scripts e procedimentos",
        ];
    return base;
  }

  if (area === "administrativo") {
    const base = isPT
      ? [
          "Organização de documentos",
          "Atendimento telefónico e presencial",
          "Utilização básica de Excel e Word",
          "Agendamento e apoio administrativo",
        ]
      : [
          "Organização de documentos",
          "Atendimento telefônico e presencial",
          "Noções de Excel e Word",
          "Agendamentos e apoio administrativo",
        ];
    return base;
  }

  return getGeneralSkillsSuggestions(destination);
}
