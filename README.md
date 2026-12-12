# Electrokebab

One-page site for **Electrokebab — Aydın İşleyen**, Anatolian psychedelic electric saz.
Next.js 15 · deployed on Vercel · no CMS, no env vars.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```


## Where to edit things

| What | File |
|------|------|
| All text, links, photos, videos, stages, gallery | `src/content/site.ts` |
| Colours, fonts, layout | `src/app/globals.css` (tokens at the top) |
| Page structure / sections | `src/app/page.tsx` |
| Plucky saz strings in the "Let's jam" section | `src/components/SazStrings.tsx` |
| Saz pluck samples (3 notes, pitched per string) | `public/audio/` |

### Adding photos
1. Drop files into `public/images/` (e.g. `public/images/santander-01.jpg`).
2. In `src/content/site.ts`, set `src: "/images/santander-01.jpg"` and a short `alt`.

Photos currently marked **TEMP** are frames from his YouTube videos.

### Booking email
Set `links.email` in `src/content/site.ts` and an "Email me" button appears in the CTA.

## Fonts
- **Headings:** [Fascinate](https://fonts.google.com/specimen/Fascinate) (SIL OFL), self-hosted via `@fontsource/fascinate`.
  The reference font *Evvel* (Onur Yıldırım) is "All Rights Reserved" with no public licence. If you license it,
  drop the `.woff2` in `public/fonts/` and point `--font-display` in `globals.css` at it.
- **Body:** DM Sans · **Labels:** DM Mono (both OFL).

## Deploy (Vercel)
Import the repo in Vercel → Framework: Next.js → Deploy. No environment variables needed.
