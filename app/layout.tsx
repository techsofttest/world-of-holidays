
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "World of Holidays | Find Your Next Adventure",
  description:
    "Discover unforgettable journeys, curated holiday packages, international tours, South India escapes and pilgrim tours with World of Holidays.",
  keywords: [
    "World of Holidays",
    "holiday packages",
    "Dubai tour packages",
    "South India tours",
    "international holidays",
    "pilgrim tours",
  ],
  openGraph: {
    title: "World of Holidays | Find Your Next Adventure",
    description:
      "Explore extraordinary destinations and find your next unforgettable journey.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
