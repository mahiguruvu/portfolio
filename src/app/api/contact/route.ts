import { profile } from "@/content/profile";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

interface ContactBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000)) {
    return Response.json(
      { ok: false, message: "Too many submissions. Please try again later." },
      { status: 429 },
    );
  }

  let body: ContactBody;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never see or fill this. Pretend success to bots.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true, mode: "sent" });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2) {
    return Response.json({ ok: false, message: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return Response.json(
      { ok: false, message: "Please add a little more detail (at least 10 characters)." },
      { status: 400 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || profile.email;
  const subject = `Portfolio contact from ${name}`;
  const text = `${message}\n\n— ${name} <${email}>`;

  const resendKey = process.env.RESEND_API_KEY;
  const configuredTo = process.env.CONTACT_TO_EMAIL;

  if (resendKey && configuredTo) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>",
          to: [configuredTo],
          reply_to: email,
          subject,
          text,
        }),
      });

      if (res.ok) {
        return Response.json({ ok: true, mode: "sent" });
      }
      console.error("[contact] Resend error:", res.status, await res.text().catch(() => ""));
    } catch (err) {
      console.error("[contact] Resend request failed:", err);
    }
  }

  // Fallback: prefilled mailto so the message still reaches you.
  const mailtoUrl = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return Response.json({ ok: true, mode: "mailto", mailtoUrl });
}
