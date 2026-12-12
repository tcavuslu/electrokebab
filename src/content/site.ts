/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit text, links and photos here.
 * ─────────────────────────────────────────────────────────────
 *
 *  Photos:
 *   • Put image files in /public/images/ and reference them as "/images/file.jpg"
 *   • Remote URLs also work (cdn.sanity.io and i.ytimg.com are allowed in next.config.ts)
 *
 *  Photos marked TEMP are frames from his YouTube videos, used until the
 *  festival / theatre photos from Google Drive are added.
 */

const yt = (id: string, quality: "maxresdefault" | "hqdefault" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${quality}.jpg`;

export type Photo = { src: string; alt: string; caption?: string };
export type LinkItem = { label: string; href: string };

export type Stage = {
  kind: string;
  title: string;
  meta: string;
  text: string;
  quote?: string;
  places?: string[];
  links?: LinkItem[];
  photo: Photo;
};

export const site = {
  name: "Electrokebab",
  artist: "Aydın İşleyen",
  tagline: "Anatolian psychedelic saz — from the street to the stage.",
  description:
    "Electrokebab is Aydın İşleyen: electric saz, cümbüş and voice. Anatolian psychedelic folk from the streets of Athens to festival and theatre stages across Europe.",

  links: {
    youtube: "https://www.youtube.com/@ElectroKebap",
    instagram: "https://www.instagram.com/electrokebab12/",
    // Booking email. Leave empty to hide the email button.
    email: "",
  },

  hero: {
    intro:
      "A musician in search, trying to be his own voice from the depths. A performer who blends the traditional with the modern, and a storyteller who crosses borders.",
    // TEMP: frame from "Dilo Ez Bimrim (Live performance / Athens)"
    photo: {
      src: yt("3CM0-kqDyPo"),
      alt: "Aydın İşleyen singing and playing electric saz, live in Athens",
    } as Photo,
    frameLabel: ["Electro saz · Live", "Athens"],
  },

  marquee: [
    "Anatolian psychedelia",
    "Electric saz",
    "Cümbüş",
    "Street",
    "Theatre",
    "Festivals",
    "Taste my kebab",
  ],

  about: {
    heading: "Folk songs, plugged in",
    paragraphs: [
      "Born in İzmir to a family from Van, Aydın İşleyen plays the saz and the cümbüş, and his music carries collective memory, shared pain and shared dreams. He came up in İzmir's multilingual street bands, singing in Kurdish, Turkish, Armenian and Laz.",
      "After leaving Turkey he played on the streets of Rhodes, then settled in Athens. Electrokebab is where he plugs those songs in: traditional melodies run through electric saz, fuzz and long psychedelic jams.",
    ],
    quote:
      "I'm a musician in search, trying to be my own voice from the depths. And at the same time, an adventurer who knows no borders.",
    instruments: ["Electric saz", "Bağlama", "Cümbüş", "Voice"],
  },

  /** "Where he's played" — add, remove or reorder freely. */
  stages: [
    {
      kind: "Theatre",
      title: "Mother Courage",
      meta: "Cesaret Ana ve Çocukları · KVS & Toneelhuis · 2025",
      text: "Actor, vocals and saz in Lisaboa Houbrechts' multilingual staging of Brecht's anti-war play, singing its songs in Kurdish.",
      places: ["Brussels", "Liège", "Wiener Festwochen", "Théâtre de la Ville Paris", "Grec Festival Barcelona", "Leuven"],
      links: [
        { label: "KVS", href: "https://www.kvs.be/en/Event/mother-courage" },
        { label: "Etcetera review", href: "https://e-tcetera.be/moeder-courage-lisaboa-houbrechts-kvs-toneelhuis/" },
        { label: "Pzazz review", href: "https://www.pzazz.theater/nl/recensies/theater/moeder-courage-in-de-grauwste-tinten-grijs" },
      ],
      // TEMP photo — replace with a photo from the play
      photo: { src: yt("ybx4odciqrA"), alt: "Aydın İşleyen playing saz, black and white" },
    },
    {
      kind: "Festival",
      title: "Festival Atlantide",
      meta: "Nantes · with Laetitia Dosch",
      text: "A live performance with actress and director Laetitia Dosch, blending music with other art forms.",
      quote:
        "One of the most thrilling moments of my live performance career. It became one of the strongest reflections of my passion for blending music with different artistic disciplines.",
      // TEMP photo — replace with a Nantes photo
      photo: { src: yt("zYKMSTkTXSM"), alt: "Electrokebab playing live on stage under red neon" },
    },
    {
      kind: "Festival",
      title: "Festival Santander",
      meta: "Santander",
      text: "Electric saz on the festival stage.",
      // TEMP photo — replace with a photo from the Festival Santander folder
      photo: { src: yt("AdNBrou7qgo"), alt: "Electrokebab singing live" },
    },
    {
      kind: "Project",
      title: "Music Is a Universal Language of Peace",
      meta: "Greek–Turkish group · Athens",
      text: "Folk songs sung in both Turkish and Greek, on the streets of Athens and online, with Alexis Dimitriadis (violin), Menelaos Zoid (bouzouki) and Taha Çavuşlu (bendir). Featured in the Greek press, including Katiousa.",
      photo: { src: yt("15vE3y5NE3g"), alt: "Playing saz with a guitarist outdoors" },
    },
    {
      kind: "Street",
      title: "The street is the first stage",
      meta: "Athens · Rhodes · Paris · Palermo",
      text: "Under the Acropolis, in Rhodes old town, on Paris and Palermo corners: an open case, a small amp, and whoever stops to dance.",
      photo: { src: yt("3gs7DPw_4tQ"), alt: "Street jam at night in the old town of Rhodes" },
    },
  ] as Stage[],

  watch: {
    featuredId: "3CM0-kqDyPo",
    featuredTitle: "Dilo Ez Bimrim — live in Athens",
    more: [
      { id: "AdNBrou7qgo", title: "Entarisi Morumus — Athens" },
      { id: "zYKMSTkTXSM", title: "Kağızmana Ismarladım — with Apiri Papiri" },
      { id: "3gs7DPw_4tQ", title: "Jamming in Rhodes old town" },
      { id: "xYGr3oi2rF4", title: "Nihavend Fantasy" },
    ],
  },

  /** Gallery photos (TEMP: YouTube frames). 6 photos fill the grid best. */
  gallery: [
    { src: yt("l16-eoeyWK4", "hqdefault"), alt: "Playing electric saz on a Paris street at night", caption: "Paris" },
    { src: yt("xYGr3oi2rF4"), alt: "Playing electric saz in an empty Athens street at night", caption: "Athens, after dark" },
    { src: yt("15vE3y5NE3g"), alt: "Two musicians playing saz and guitar outdoors", caption: "Greek folk session" },
    { src: yt("pDm061bQIlc"), alt: "Aydın İşleyen with a saz against a brick wall", caption: "Ελπίδα" },
    { src: yt("3CM0-kqDyPo"), alt: "Singing with electric saz", caption: "Dilo Ez Bimrim" },
    { src: yt("zYKMSTkTXSM"), alt: "Band on stage under red neon", caption: "With Apiri Papiri" },
  ] as Photo[],

  press: [
    { label: "KVS Brussels", href: "https://www.kvs.be/en/Event/mother-courage" },
    { label: "Etcetera", href: "https://e-tcetera.be/moeder-courage-lisaboa-houbrechts-kvs-toneelhuis/" },
    { label: "Pzazz", href: "https://www.pzazz.theater/nl/recensies/theater/moeder-courage-in-de-grauwste-tinten-grijs" },
    { label: "Katiousa", href: "" },
  ] as LinkItem[],

  jam: {
    heading: "Let's jam",
    sub: "Taste my kebab",
    text: "Festivals, theatre, music for performance, bars, private nights or a jam on the corner. Send a message and let's make some noise.",
  },
};
