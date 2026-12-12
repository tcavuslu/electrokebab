# Electrokebab

One-page site for **Electrokebab — Aydın İşleyen**, Anatolian psychedelic electric saz.
Next.js 15 · deployed on Vercel · optional Sanity CMS for upcoming shows.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

The site builds and runs **without** any env vars. Sanity is optional (see below).

## Where to edit things

| What | File |
|------|------|
| All text, links, photos, videos, stages, gallery | `src/content/site.ts` |
| Colours, fonts, layout | `src/app/globals.css` (tokens at the top) |
| Page structure / sections | `src/app/page.tsx` |
| Plucky saz strings in the "Let's jam" section | `src/components/SazStrings.tsx` |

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

## Sanity (optional): upcoming shows

If `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, published **Event** documents from `/studio` with a future date
appear as "Upcoming shows" under the Stages section. Without it, that block is hidden and `/studio` shows a setup note.

| Setting | Value |
|---------|-------|
| Env file | `.env.local` (copy from `.env.example`) |
| CMS fields | `sanity/schemaTypes/event.ts` |

Full setup guide: [steps.md](./steps.md)

## Deploy (Vercel)
Import the repo in Vercel → Framework: Next.js → Deploy. Add the Sanity env vars only if you use the CMS.
