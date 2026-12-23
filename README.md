# sithijakalhara.com

Portfolio of Sithija Kalhara, in English (`/`) and Japanese (`/ja`). Built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion and React Three Fiber. If the browser has no WebGL, the 3D core is replaced by a still drawing.

## Run it

```bash
npm install
npm run dev
```

Needs Node.js 18.18 or newer.

## Change the content

| What | Where |
| --- | --- |
| Projects and timeline | `src/data/projects.ts` |
| Bio, skills, focus areas, socials | `src/data/profile.ts` |
| Section text, English and Japanese | `t("English", "日本語")` in `src/components/sections` |
| What NEXUS knows | `SITHIJA_CONTEXT` in `src/app/api/chat/route.ts` |
| Mr. Flexy page (`/mr-flexy`) | `src/components/FlexyPage.tsx` |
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
