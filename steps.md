# Electrokebab — Setup Steps

This repo is a **one-page musician website** that demonstrates how **Sanity CMS** connects to a **Next.js** site.

| URL | Purpose |
|-----|---------|
| `/` | Public website — shows events from Sanity |
| `/studio` | Admin panel — add/edit/delete events |

---

## What is this project?

```
┌─────────────────────────────────────────────────────────────┐
│  YOUR CODE (this GitHub repo)                               │
│                                                             │
│  sanity/schemaTypes/event.ts  ──► defines CMS fields        │
│  src/app/page.tsx             ──► fetches & displays events │
│  src/app/studio/              ──► admin UI for musician     │
└──────────────────────────┬──────────────────────────────────┘
                           │  connected via projectId + dataset
                           ▼
┌─────────────────────────────────────────────────────────────┐
│  SANITY CLOUD (free)                                        │
│  Project: electrokebab                                      │
│  Dataset: electrokebab                                      │
│  Stores: event documents (title, date, venue, etc.)         │
└─────────────────────────────────────────────────────────────┘
```

**Important:** CMS fields are **not** created in a Sanity dashboard UI. They are defined in **code**:

- File: `sanity/schemaTypes/event.ts`
- Each `defineField({ ... })` = one input in the admin panel
- When you change this file and restart `npm run dev`, Studio updates

---

## Step 1 — Open this project in Cursor

You should already have this folder locally. If not:

```bash
git clone https://github.com/tcavuslu/electrokebab.git
cd electrokebab
```

---

## Step 2 — Install dependencies

```bash
npm install
```

---

## Step 3 — Connect to your Sanity project

### 3a. Find your Project ID

1. Go to [sanity.io/manage](https://www.sanity.io/manage)
2. Click project **electrokebab**
3. Copy **Project ID** (looks like `a1b2c3d4`)

### 3b. Create `.env.local`

Copy the example file and fill in your Project ID:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=paste_your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=electrokebab
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_ORGANIZATION_ID=paste_your_organization_id_here
SANITY_STUDIO_URL=http://localhost:3333
```

> **Dataset name:** You said your dataset is `electrokebab`. If Sanity created `production` instead, check **Datasets** tab in sanity.io/manage and use that exact name.

### 3c. What connects what?

| File | Role |
|------|------|
| `.env.local` | Tells Next.js which Sanity project/dataset to use |
| `sanity.config.ts` | Tells Studio (`/studio`) which project/dataset to use |
| `src/sanity/client.ts` | Fetches content for the public website |
| `sanity/schemaTypes/event.ts` | Defines the Event form fields in Studio |

All four must use the **same** `projectId` and `dataset`.

---

## Step 4 — Add CORS for local development

Sanity blocks unknown websites from accessing your data. Add localhost:

1. [sanity.io/manage](https://www.sanity.io/manage) → **electrokebab**
2. **API** → **CORS origins** → **Add CORS origin**
3. Add both origins (if you use them):
   - `http://localhost:3000` (Next.js site + embedded `/studio`)
   - `http://localhost:3333` (standalone Studio via `npm run studio`)
4. Check **Allow credentials** for each
5. Save

---

## Step 5 — Run locally

```bash
npm run dev
```

Open:

- **Website:** http://localhost:3000
- **Admin CMS:** http://localhost:3000/studio

On first visit to `/studio`, log in with your Sanity account (same GitHub login you used for Sanity).

---

## Step 6 — Add your first event (admin workflow)

This is what the musician will do day-to-day:

1. Go to **http://localhost:3000/studio**
2. In the left sidebar, click **Event**
3. Click **Create** (or the + button)
4. Fill in:
   - **Event Title** (required)
   - **Date & Time** (required)
   - **Venue**, **City**, **Ticket URL**, **Description** (optional)
5. Click **Publish** (top right — not just Save draft)
6. Go to **http://localhost:3000** and refresh — your event appears

**Draft vs Published:** Only **Published** documents show on the public site.

---

## Step 7 — How fields map from CMS → website

| CMS field (Studio) | Code field name | Shown on website |
|--------------------|-----------------|------------------|
| Event Title | `title` | Event card heading |
| Date & Time | `date` | Formatted date under title |
| Venue | `venue` | Location line |
| City | `city` | Location line |
| Ticket URL | `ticketUrl` | "Get tickets" button |
| Description | `description` | Paragraph text |

The fetch query lives in `src/sanity/queries.ts`:

```groq
*[_type == "event"] | order(date asc) { ... }
```

This reads all documents of type `event` from your dataset, sorted by date.

---

## Step 8 — Push to GitHub

```bash
git add .
git commit -m "Initial Next.js + Sanity events demo"
git branch -M main
git remote add origin https://github.com/tcavuslu/electrokebab.git
git push -u origin main
```

(If remote already exists, skip `git remote add`.)

---

## Step 9 — Deploy on Vercel

You said GitHub is already connected to Vercel:

1. [vercel.com](https://vercel.com) → **Add New Project**
2. Import **tcavuslu/electrokebab**
3. Add **Environment Variables** (same as `.env.local`):
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `NEXT_PUBLIC_SANITY_API_VERSION`
4. Deploy

After deploy, add CORS for production URL:

- `https://your-project.vercel.app`
- `https://yourdomain.com` (when you add a domain)

---

## Step 10 — Invite the musician as editor

1. [sanity.io/manage](https://www.sanity.io/manage) → **electrokebab** → **Members**
2. **Invite member** → their email → role **Editor**
3. They log in at `yoursite.com/studio` and edit events — no GitHub or code needed

---

## Adding more CMS content types later

To add e.g. **Gallery** or **Site Settings**:

1. Create `sanity/schemaTypes/galleryImage.ts` (copy pattern from `event.ts`)
2. Register it in `sanity/schemaTypes/index.ts`
3. Create a GROQ query in `src/sanity/queries.ts`
4. Fetch and display in `src/app/page.tsx`
5. Restart dev server — new type appears in `/studio` sidebar

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| "Missing NEXT_PUBLIC_SANITY_PROJECT_ID" | Create `.env.local` from `.env.example` |
| Studio blank / CORS error | Add `http://localhost:3000` in Sanity CORS settings |
| Events not showing | Make sure you clicked **Publish**, not just Save |
| Wrong dataset | Check dataset name in sanity.io/manage → Datasets |
| `/studio` 404 on Vercel | Redeploy after adding env vars |

---

## File map (quick reference)

```
electrokebab/
├── steps.md                          ← you are here
├── .env.example                      ← copy to .env.local
├── sanity.config.ts                  ← Studio config
├── sanity/
│   └── schemaTypes/
│       ├── event.ts                  ← CMS FIELD DEFINITIONS
│       └── index.ts                  ← register schemas
├── src/
│   ├── app/
│   │   ├── page.tsx                  ← public one-pager
│   │   └── studio/[[...tool]]/page.tsx  ← admin CMS
│   ├── components/
│   │   └── EventsList.tsx            ← event cards UI
│   └── sanity/
│       ├── client.ts                 ← API connection
│       ├── env.ts                    ← reads env vars
│       └── queries.ts                ← GROQ queries
└── package.json
```

---

## Next steps after this demo works

1. Add more schemas (gallery, hero text, social links)
2. Replace simple styling with your Figma design
3. Connect custom domain on Vercel
4. Train the musician on `/studio` only
