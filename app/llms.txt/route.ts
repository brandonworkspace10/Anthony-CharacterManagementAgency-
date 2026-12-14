import { acts } from "@/lib/acts";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";

// A plain-text summary of the business for AI assistants and answer engines (https://llmstxt.org).
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is an independent entertainment booking agency. One call books one performer or a whole cast — tribute artists, holiday characters, superheroes and party entertainers for birthdays, holiday parties, corporate events, schools, weddings and festivals.`,
    "",
    `- Phone / text: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Free quote: ${site.url}/book`,
    "",
    "## Acts",
    "",
    ...acts.map((a) => `- [${a.name}](${site.url}/talent/${a.slug}): ${a.intro}`),
    "",
    ...acts.flatMap((a) => [`## ${a.name} — FAQ`, "", ...a.faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""])]),
    "## General FAQ",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
