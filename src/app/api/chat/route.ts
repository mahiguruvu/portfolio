import { localAnswer } from "@/lib/search";
import { generateAiReply, hasAiKey } from "@/lib/ai";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

interface IncomingMessage {
  role?: string;
  content?: unknown;
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`chat:${ip}`, 20, 10 * 60 * 1000)) {
    return Response.json(
      { reply: "Too many requests. Please wait a moment and try again.", source: "error" },
      { status: 429 },
    );
  }

  let body: { messages?: IncomingMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ reply: "Invalid request body.", source: "error" }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const question =
    typeof lastUser?.content === "string" ? lastUser.content.trim() : "";

  if (!question) {
    return Response.json(
      { reply: "Please ask a question about my work, skills, or availability.", source: "error" },
      { status: 400 },
    );
  }

  if (question.length > 2000) {
    return Response.json(
      { reply: "That question is too long. Please shorten it and try again.", source: "error" },
      { status: 413 },
    );
  }

  // No key configured: local retrieval only.
  if (!hasAiKey()) {
    return Response.json({
      reply: localAnswer(question),
      source: "local",
      note: "AI key not configured — answered from local portfolio search.",
    });
  }

  try {
    const reply = await generateAiReply(
      messages as { role: string; content: string }[],
    );
    return Response.json({ reply, source: "ai" });
  } catch (err) {
    const fallback = localAnswer(question);
    const reason = err instanceof Error ? err.message : "unknown error";
    console.error("[chat] AI generation failed:", reason);
    return Response.json({
      reply: `${fallback}\n\n(The AI provider was unavailable, so this came from local search.)`,
      source: "local",
      degraded: true,
    });
  }
}
