import Image from "next/image";
import type { Event } from "@/sanity/queries";
import { urlFor } from "@/sanity/image";

function formatDate(dateString: string) {
  const d = new Date(dateString);
  return {
    day: d.toLocaleDateString("en-GB", { day: "2-digit" }),
    month: d.toLocaleDateString("en-GB", { month: "short" }),
    full: d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }),
  };
}

/** Shows managed in Sanity Studio (/studio → Event). */
export function EventsList({ events }: { events: Event[] }) {
  return (
    <ul className="events">
      {events.map((event) => {
        const date = formatDate(event.date);
        return (
          <li key={event._id} className="event">
            <time dateTime={event.date} className="event__date" title={date.full}>
              <span>{date.day}</span>
              <span>{date.month}</span>
            </time>
            {event.image?.asset && (
              <Image
                src={urlFor(event.image).width(240).height(240).url()}
                alt={event.image.alt ?? event.title}
                width={120}
                height={120}
                className="event__img"
              />
            )}
            <div className="event__body">
              {event.category && <p className="event__cat">{event.category}</p>}
              <h4 className="event__title">{event.title}</h4>
              {(event.venue || event.city) && (
                <p className="event__where">{[event.venue, event.city].filter(Boolean).join(", ")}</p>
              )}
              {event.description && <p className="event__desc">{event.description}</p>}
            </div>
            {event.ticketUrl && (
              <a href={event.ticketUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
                Tickets
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
