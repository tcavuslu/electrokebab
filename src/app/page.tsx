import Link from "next/link";
import { EventsList } from "@/components/EventsList";
import { client } from "@/sanity/client";
import { dataset } from "@/sanity/env";
import { EVENTS_QUERY, type Event } from "@/sanity/queries";

export const revalidate = 30;

export default async function HomePage() {
  const events = await client.fetch<Event[]>(EVENTS_QUERY);

  return (
    <main className="min-h-screen">
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">
              Musician site demo
            </p>
            <h1 className="text-2xl font-bold text-white">Electrokebab</h1>
          </div>
          <Link
            href="/studio"
            className="rounded-lg border border-zinc-600 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-amber-500 hover:text-amber-400"
          >
            Edit content →
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white">Upcoming Events</h2>
          <p className="mt-2 text-zinc-400">
            These events are loaded from your Sanity dataset{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-sm text-amber-400">
              {dataset}
            </code>
            . Edit them in the admin panel.
          </p>
        </div>

        <EventsList events={events} />

        <footer className="mt-16 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-500">
          <p>
            Public site: <span className="text-zinc-400">/</span> · Admin CMS:{" "}
            <Link href="/studio" className="text-amber-400 hover:underline">
              /studio
            </Link>
          </p>
        </footer>
      </section>
    </main>
  );
}
