import { NextResponse } from "next/server";
import { contactSubmissionSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendContactLead } from "@/lib/email";
import { siteContent } from "@/content/site.config";

export const runtime = "nodejs";

const MIN_FILL_MS = 2000; // tempo mínimo plausível de preenchimento (time-trap)

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return true; // desabilitado
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  const data = (await res.json()) as { success: boolean };
  return data.success;
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const parsed = contactSubmissionSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const fields: Record<string, string> = {};
    for (const [k, v] of Object.entries(fieldErrors)) {
      if (v && v.length) fields[k] = v[0]!;
    }
    return NextResponse.json({ ok: false, error: "validation", fields }, { status: 422 });
  }

  const data = parsed.data;

  // Honeypot: preenchido => bot. Resposta "ok" segura, sem enviar e-mail.
  if (data._hp && data._hp.length > 0) {
    return NextResponse.json({ ok: true });
  }

  // Time-trap: envio rápido demais => provável bot. Descarta silenciosamente.
  if (typeof data._t === "number" && Date.now() - data._t < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  // Rate limit por IP.
  const ip = clientIp(req);
  const rl = checkRateLimit(`contato:${ip}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", retryAfter: rl.retryAfter },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } },
    );
  }

  // Turnstile (se habilitado).
  const turnstileOk = await verifyTurnstile(data.turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  try {
    await sendContactLead({
      name: data.name,
      email: data.email || undefined,
      phone: data.phone || undefined,
      message: data.message,
      interestId: data.interestId,
      businessName: siteContent.business.name,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "email_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
