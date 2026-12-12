import type { Metadata, Viewport } from "next";
import "@fontsource/fascinate/latin.css";
import "@fontsource/fascinate/latin-ext.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.artist} · Anatolian psychedelic saz`,
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.artist}`,
    description: site.description,
    images: [site.hero.photo.src],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#120d0c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
