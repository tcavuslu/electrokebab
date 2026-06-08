# Electrokebab

One-page musician website with **Sanity CMS** for events.

## Quick start

```bash
npm install
cp .env.example .env.local   # add your Sanity Project ID
npm run dev
```

- Website: http://localhost:3000
- Admin CMS: http://localhost:3000/studio

**Full setup guide:** see [steps.md](./steps.md)

## Sanity connection

| Setting | Value |
|---------|-------|
| Project | electrokebab |
| Dataset | production |
| Env file | `.env.local` (gitignored — copy from `.env.example`) |
| CMS fields | `sanity/schemaTypes/event.ts` |
