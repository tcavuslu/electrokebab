export type Event = {
  _id: string;
  title: string;
  date: string;
  venue?: string;
  city?: string;
  ticketUrl?: string;
  description?: string;
};

export const EVENTS_QUERY = `*[_type == "event"] | order(date asc) {
  _id,
  title,
  date,
  venue,
  city,
  ticketUrl,
  description
}`;
