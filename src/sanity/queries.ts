export type SanityImage = {
  asset?: { _ref: string };
  alt?: string;
};

export type Event = {
  _id: string;
  title: string;
  date: string;
  venue?: string;
  city?: string;
  ticketUrl?: string;
  description?: string;
  image?: SanityImage;
};

export const EVENTS_QUERY = `*[_type == "event"] | order(date asc) {
  _id,
  title,
  date,
  venue,
  city,
  ticketUrl,
  description,
  image {
    asset,
    alt
  }
}`;
