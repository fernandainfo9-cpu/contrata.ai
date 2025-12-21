Deploy inicial na Vercel
# Contrata.AI

MVP de um gerador de currículos com IA em Next.js + TypeScript + Tailwind.

## Funcionalidades

- Landing page com oferta do produto (R$5,99 / €2,99).
- Editor de currículo com:
  - Destino: Brasil ou Portugal (inspirado no Europass).
  - Nome, email, localização, resumo, skills.
  - Experiências com IA para gerar bullets.
- Preview imprimível com botão "Imprimir / Salvar PDF".
- API de IA `/api/generate`:
  - Usa OpenAI se `OPENAI_API_KEY` estiver configurada.
  - Caso não esteja, retorna bullets mock de boa qualidade.

## Rodando localmente

1. Instale as dependências:

```bash
npm install
```

2. Rode o servidor de desenvolvimento:

```bash
npm run dev
```

3. Abra no navegador:

- http://localhost:3000

## Variáveis de ambiente

Crie um arquivo `.env.local` na raiz com:

```bash
OPENAI_API_KEY=SEU_TOKEN_AQUI
```

Se não definir essa variável, a API ainda funciona, mas usando textos mock.

## Deploy

- Suba o código para um repositório (GitHub, GitLab, etc).
- No Vercel:
  - Clique em "New Project" → importe o repositório.
  - Defina `OPENAI_API_KEY` em "Environment Variables" (opcional).
  - Conclua o deploy.

O mesmo código pode ser enviado como infoproduto via plataformas como Kwifi, dando acesso ao repositório ou ao projeto já publicado.
