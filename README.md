# East Coast Entertainment

Marketing and booking site for East Coast Entertainment, an independent booking agency for tribute artists,
costumed characters, party entertainers and on-camera talent from Maine to Florida.

**Stack:** Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, Motion, Lenis smooth scroll.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages prerender statically)
```

## Where things live

| What | File |
| --- | --- |
| Phone, email, socials, service states | `lib/site.ts` |
| Acts: copy, photos, videos, SEO, occasions | `lib/acts.ts` |
| FAQ (also emitted as FAQPage schema) | `lib/faq.ts` |
| Photo manifest (size + blur placeholder) | `lib/media.json` |
| Photos / videos | `public/media/<act>/NN.webp`, `public/media/video/` |
| Quote + performer lead API | `app/api/lead/route.ts` |

### Adding photos

Drop optimized `.webp` files into `public/media/<act>/` and add a matching entry to `lib/media.json`
(`src`, `w`, `h`, `blur`), then reference the number in the act's `gallery` list in `lib/acts.ts`.

## Lead delivery

Quote requests (`/book`) and performer applications (`/join`) POST to `/api/lead`, which delivers via
**Resend email** (`RESEND_API_KEY`) and/or a **webhook** (`LEAD_WEBHOOK_URL`). If neither is configured or both fail,
the visitor gets one-tap "Send by text / Send by email" buttons with every detail pre-filled, so no lead is lost.
See `.env.example`.

## Deploy

Import the repo into Vercel (framework auto-detected), set the env vars above, and point
`eastcoastentertainment123.com` at the project.
