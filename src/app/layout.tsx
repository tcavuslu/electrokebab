import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Electrokebab — Events",
  description: "Musician one-pager with Sanity CMS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
