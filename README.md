# sithijakalhara.com

Portfolio of Sithija Kalhara, in English (`/`) and Japanese (`/ja`). Built with Next.js 14 and TypeScript.

The name Sithija comes from සිතිජ, Sinhala for "horizon". The hero draws the sky over Oyama, Japan, at its current time of day with a WebGL shader, and the page switches between a day and a night palette with it. Without WebGL, a CSS gradient is shown instead.

## Run it

```bash
npm install
npm run dev
```

Needs Node.js 18.18 or newer.

## Change the content

| What | Where |
| --- | --- |
| Projects, skills, timeline | `src/data/projects.ts` |
| All other text, English and Japanese | `src/data/copy.ts` |
| Contact details and links | `src/data/site.ts` |
| What NEXUS knows | `SITHIJA_CONTEXT` in `src/app/api/chat/route.ts` |
| Mr. Flexy page (`/mr-flexy`) | `flexy` in `src/data/copy.ts` |
| Portrait | `public/sithija-kalhara.jpg` |
| Résumé | `scripts/resume.html`, printed to `public/resume.pdf` |

Posts come from dev.to by themselves.

## Environment variables

Set these in Vercel, or in `.env.local` when working locally. Never commit them.

| Name | Used for |
| --- | --- |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Contact form |
| `GITHUB_TOKEN` | Contribution calendar and streaks |
| `YOUTUBE_API_KEY` | Detecting live streams |
| `GEMINI_API_KEY` | NEXUS chat |
| `GEMINI_MODEL` | Optional: a different Gemini model |
