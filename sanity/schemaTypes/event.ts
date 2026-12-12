import { defineField, defineType } from "sanity";

/**
 * THIS FILE DEFINES THE CMS FIELDS.
 *
 * Each `defineField` becomes an input in Sanity Studio (/studio).
 * When you add a field here and restart dev, the admin UI updates automatically.
 * Content saved in Studio is stored in your Sanity dataset (cloud database).
 */
export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Event Title",
      type: "string",
      description: "e.g. Live at Berghain",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Type",
      type: "string",
      options: {
        list: ["Festival", "Theatre", "Concert", "Street", "Workshop"],
      },
    }),
    defineField({
      name: "image",
      title: "Event Image",
      type: "image",
      options: {
        hotspot: true, // lets editors crop/focus the image
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image for accessibility",
        }),
      ],
    }),
    defineField({
      name: "date",
      title: "Date & Time",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "venue",
      title: "Venue",
      type: "string",
      description: "Club or venue name",
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
    }),
    defineField({
      name: "ticketUrl",
      title: "Ticket URL",
      type: "url",
      description: "Link to buy tickets (optional)",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
  ],
  orderings: [
    {
      title: "Date (newest first)",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      city: "city",
      date: "date",
    },
    prepare({ title, city, date }) {
      const formattedDate = date
        ? new Date(date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "No date";
      return {
        title,
        subtitle: [city, formattedDate].filter(Boolean).join(" · "),
      };
    },
  },
});
