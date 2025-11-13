const GEMINI_API_KEY = '';

const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export type Suggestion = {
  title: string;
  tmdb_query: string;
};

export async function getSuggestion(
  userDescription: string,
): Promise<Suggestion> {
  const prompt = `
Você é um recomendador de filmes. O usuário descreve o que quer assistir.
Retorne **apenas uma** sugestão de filme (filme, não série).

Responda **somente** em JSON no seguinte formato:

{
  "title": "Título do Filme",
  "tmdb_query": "texto para buscar na TMDb"
}

Regras:
- O título deve ser reconhecido internacionalmente (como no TMDb).
- A tmdb_query deve ser uma string curta, útil para o endpoint /search/movie.
- Não inclua texto fora do JSON, nem comentários.
Descrição: """${userDescription}"""
`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.7,
      topP: 0.9,
    },
  };

  const resp = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await resp.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) throw new Error('Resposta vazia');
  const parsed = JSON.parse(text);
  if (!parsed.title || !parsed.tmdb_query)
    throw new Error('Resposta mal formatada');
  return parsed;
}
