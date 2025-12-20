import type { NextApiRequest, NextApiResponse } from "next";

type ReqBody = {
  job_title?: string;
  job_description?: string;
  language?: "pt-br" | "pt-pt";
  tone?: "profissional" | "conciso";
};

type ResBody = { bullets: string[] } | { error: string };

const MAX_DESC = 2000;

function sanitize(str: unknown): string {
  return String(str ?? "")
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
    .trim();
}

/**
 * PROMPT (usado se OPENAI_API_KEY estiver configurada):
 *
 * "You are a professional resume writer optimized for ATS. Input: job_title, job_description, language, tone. Output strict JSON {"bullets": ["..."]}. Create 3–6 powerful, short bullets. Start each with an action verb. Prefer measurable results. Keep under 110 characters each. Language must follow the input PT-BR or PT-PT."
 */

async function callOpenAI(payload: ReqBody): Promise<string[] | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const prompt = `You are a professional resume writer optimized for ATS. Input: job_title=${payload.job_title}, job_description=${payload.job_description}, language=${payload.language}, tone=${payload.tone}. Output strict JSON {"bullets": ["..."]}. Create 3–6 powerful, short bullets. Start each with an action verb. Prefer measurable results. Keep under 110 characters each. Language must follow the input PT-BR or PT-PT.`;

  try {
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 230,
        temperature: 0.2,
      }),
    });

    if (!resp.ok) {
      console.error("OpenAI error", await resp.text());
      return null;
    }

    const json = await resp.json();
    const content = json?.choices?.[0]?.message?.content;
    if (!content || typeof content !== "string") return null;

    const match = content.match(/{[\s\S]*}/);
    if (!match) return null;
    const parsed = JSON.parse(match[0]);
    if (!parsed || !Array.isArray(parsed.bullets)) return null;
    return parsed.bullets.map((b: unknown) => sanitize(b)).slice(0, 6);
  } catch (err) {
    console.error("OpenAI call failed", err);
    return null;
  }
}

function mockBullets(title?: string): string[] {
  const base = title && title.trim().length ? title.trim() : "profissional";
  return [
    `Atuou como ${base} contribuindo para resultados da equipa.`,
    "Melhorou processos internos e apoiou na resolução de problemas.",
    "Colaborou com diferentes áreas para cumprir metas e prazos.",
  ];
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResBody>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body: ReqBody = req.body ?? {};
  let job_title = sanitize(body.job_title);
  let job_description = sanitize(body.job_description);
  const language =
    body.language === "pt-pt" || body.language === "pt-br"
      ? body.language
      : "pt-br";
  const tone = body.tone ?? "profissional";

  if (!job_title && !job_description) {
    return res
      .status(400)
      .json({ error: "job_title or job_description is required" });
  }

  if (job_description.length > MAX_DESC) {
    job_description = job_description.slice(0, MAX_DESC);
  }

  const aiResult = await callOpenAI({
    job_title,
    job_description,
    language,
    tone,
  });

  if (aiResult && aiResult.length) {
    return res.status(200).json({ bullets: aiResult });
  }

  return res.status(200).json({ bullets: mockBullets(job_title) });
}
