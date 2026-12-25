import { buildPortfolioContext } from "./search";

// Server-only: reads the API key and calls an OpenAI-compatible chat endpoint.
// Never imported by client components.

export function hasAiKey(): boolean {
  return Boolean(process.env.OPENAI_API_KEY);
}

export async function generateAiReply(
  history: { role: string; content: string }[],
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY");

  const base = (
    process.env.OPENAI_BASE_URL || "https://api.openai.com/v1"
  ).replace(/\/$/, "");
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const trimmed = history
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content }));

  const messages = [
    { role: "system", content: buildPortfolioContext() },
    ...trimmed,
  ];

  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.4,
      max_tokens: 600,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`AI provider returned ${res.status}: ${detail.slice(0, 180)}`);
  }

  const data = await res.json();
  const reply: unknown = data?.choices?.[0]?.message?.content;

  if (typeof reply !== "string" || !reply.trim()) {
    throw new Error("AI provider returned an empty response");
  }

  return reply.trim();
}
