import Link from "next/link";
import type { Event } from "@/sanity/queries";
import Image from "next/image";
import { urlFor } from "@/sanity/image";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function EventsList({ events }: { events: Event[] }) {
  if (events.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-600 bg-zinc-900/50 p-8 text-center">
        <p className="text-lg font-medium text-zinc-200">No events yet</p>
        <p className="mt-2 text-sm text-zinc-400">
          Add your first event in{" "}
          <Link href="/studio" className="text-amber-400 underline hover:text-amber-300">
            Sanity Studio
          </Link>
          , then refresh this page.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-4">
      {events.map((event) => (
        <li
          key={event._id}
          className="rounded-xl border border-zinc-700 bg-zinc-900 p-6 shadow-lg"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
            {event.image?.asset && (
              <Image
                src={urlFor(event.image).width(800).height(450).url()}
                alt={event.image.alt ?? event.title}
                width={800}
                height={450}
                className="mb-4 w-full rounded-lg object-cover"
              />
              )}              
              <h3 className="text-xl font-semibold text-white">{event.title}</h3>
              <p className="mt-1 text-sm text-amber-400">{formatDate(event.date)}</p>
              {(event.venue || event.city) && (
                <p className="mt-2 text-zinc-300">
                  {[event.venue, event.city].filter(Boolean).join(", ")}
                </p>
              )}
              {event.description && (
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {event.description}
                </p>
              )}
            </div>
            {event.ticketUrl && (
              <a
                href={event.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex shrink-0 items-center justify-center rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400 sm:mt-0"
              >
                Get tickets
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
