import { NextResponse } from "next/server";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 500) {
    for (const [entryKey, times] of hits) {
      if (times.every((time) => now - time > WINDOW_MS)) hits.delete(entryKey);
    }
  }

  return false;
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const key = forwarded?.split(",")[0]?.trim() || "local";

  if (isRateLimited(key)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many messages from this connection. Please try again later or email ${site.email}.`,
      },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "The message could not be read." },
      { status: 400 },
    );
  }

  // Honeypot: a filled field means a bot. Accept silently, send nothing.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 254);
  const company = clean(body.company, 120);
  const budget = clean(body.budget, 60);
  const projectType = clean(body.projectType, 60);
  const message = clean(body.message, 5000);

  if (name.length < 2 || !isValidEmail(email) || message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please add your name, a valid email address and a message of at least 10 characters.",
      },
      { status: 422 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.email;

  if (!apiKey || !from) {
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        error: `The contact form is not connected yet. Please write directly to ${site.email}.`,
      },
      { status: 503 },
    );
  }

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    projectType ? `Project: ${projectType}` : null,
    budget ? `Budget: ${budget}` : null,
    "",
    message,
  ].filter((line): line is string => line !== null);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New enquiry — ${name}${company ? ` (${company})` : ""}`,
      text: lines.join("\n"),
      html: `<div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0a0a0a">
        <p style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#5b5b57;margin:0 0 16px">Erster Mond — new enquiry</p>
        <p><strong>${escapeHtml(name)}</strong>${company ? ` — ${escapeHtml(company)}` : ""}</p>
        <p><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        ${projectType ? `<p><strong>Project:</strong> ${escapeHtml(projectType)}</p>` : ""}
        ${budget ? `<p><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ""}
        <hr style="border:0;border-top:1px solid #d8d8d3;margin:24px 0" />
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      </div>`,
    }),
  });

  if (!response.ok) {
    console.error("Contact form delivery failed", await response.text());
    return NextResponse.json(
      {
        ok: false,
        error: `The message could not be delivered. Please email ${site.email} directly.`,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
