import { NextResponse } from "next/server";
import { leadToText, type Lead } from "@/lib/lead";
import { site } from "@/lib/site";

const MAX = 4000;

function clean(v: unknown, max = 300): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const email = clean(body.email, 200);
  const name = clean(body.name, 120);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 422 });
  }

  let lead: Lead;
  if (body.kind === "performer") {
    lead = {
      kind: "performer",
      name,
      email,
      phone: clean(body.phone, 40),
      act: clean(body.act, 120),
      location: clean(body.location, 120),
      links: clean(body.links, 600),
      notes: clean(body.notes, MAX),
    };
  } else {
    lead = {
      kind: "quote",
      acts: Array.isArray(body.acts)
        ? body.acts
            .map((a) => clean(a, 120))
            .filter(Boolean)
            .slice(0, 10)
        : [],
      count: clean(body.count, 40),
      occasion: clean(body.occasion, 120),
      date: clean(body.date, 40),
      city: clean(body.city, 120),
      state: clean(body.state, 40),
      guests: clean(body.guests, 40),
      name,
      email,
      phone: clean(body.phone, 40),
      contact: clean(body.contact, 40),
      notes: clean(body.notes, MAX),
    };
  }

  const text = leadToText(lead);
  const subject =
    lead.kind === "quote"
      ? `New quote request: ${lead.acts.join(", ") || "Recommendation"} — ${lead.date || "date TBD"}`
      : `Performer application: ${lead.name} (${lead.act})`;

  let delivered = false;

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fallbackFrom = `${site.name} <onboarding@resend.dev>`;
    const send = (from: string) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: (process.env.LEAD_TO_EMAIL || site.email).split(",").map((s) => s.trim()),
          reply_to: lead.email,
          subject,
          text,
          html: `<pre style="font:15px/1.6 -apple-system,Segoe UI,sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
        }),
      });
    try {
      const from = process.env.LEAD_FROM_EMAIL || fallbackFrom;
      let r = await send(from);
      // A sender on a domain that isn't verified in Resend yet is rejected (403/422).
      // Retry from Resend's shared sender so the lead still arrives.
      if (!r.ok && (r.status === 403 || r.status === 422) && from !== fallbackFrom) {
        console.error("[lead] resend rejected sender", from, r.status, await r.text());
        r = await send(fallbackFrom);
      }
      delivered ||= r.ok;
      if (!r.ok) console.error("[lead] resend failed", r.status, await r.text());
    } catch (e) {
      console.error("[lead] resend error", e);
    }
  }

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, subject, text, source: "website", receivedAt: new Date().toISOString() }),
      });
      delivered ||= r.ok;
      if (!r.ok) console.error("[lead] webhook failed", r.status);
    } catch (e) {
      console.error("[lead] webhook error", e);
    }
  }

  if (!delivered) {
    console.warn("[lead] no delivery channel succeeded; client will fall back to SMS/email\n" + text);
    return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
