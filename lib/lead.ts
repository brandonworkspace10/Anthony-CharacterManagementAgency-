import { site } from "./site";

export type QuoteLead = {
  kind: "quote";
  acts: string[];
  count: string;
  occasion: string;
  date: string;
  city: string;
  state: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  contact: string;
  notes: string;
};

export type PerformerLead = {
  kind: "performer";
  name: string;
  email: string;
  phone: string;
  act: string;
  location: string;
  links: string;
  notes: string;
};

export type Lead = QuoteLead | PerformerLead;

export function leadToText(l: Lead): string {
  if (l.kind === "quote") {
    return [
      "Entertainment booking inquiry",
      `Act(s): ${l.acts.join(", ") || "Not sure — please recommend"}`,
      `Performers needed: ${l.count || "—"}`,
      `Occasion: ${l.occasion || "—"}`,
      `Date: ${l.date || "—"}`,
      `Location: ${[l.city, l.state].filter(Boolean).join(", ") || "—"}`,
      `Guests: ${l.guests || "—"}`,
      `Name: ${l.name}`,
      `Phone: ${l.phone || "—"}`,
      `Email: ${l.email}`,
      `Best way to reach: ${l.contact || "—"}`,
      `Details: ${l.notes || "—"}`,
    ].join("\n");
  }
  return [
    "Performer application",
    `Name: ${l.name}`,
    `Act: ${l.act}`,
    `Based in: ${l.location || "—"}`,
    `Phone: ${l.phone || "—"}`,
    `Email: ${l.email}`,
    `Links: ${l.links || "—"}`,
    `About: ${l.notes || "—"}`,
  ].join("\n");
}

export function smsLink(text: string) {
  return `${site.smsHref}?&body=${encodeURIComponent(text)}`;
}

export function mailLink(subject: string, text: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

export async function submitLead(lead: Lead & { company?: string }): Promise<"sent" | "fallback"> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
    return res.ok && data.ok ? "sent" : "fallback";
  } catch {
    return "fallback";
  }
}
