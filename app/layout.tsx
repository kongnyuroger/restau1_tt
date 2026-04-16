import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Bella Cucina – Fine Dining Restaurant",
  description:
    "Experience exquisite cuisine crafted with passion. Fresh ingredients, bold flavors, unforgettable moments. Reserve your table at La Bella Cucina today.",
  keywords: "restaurant, fine dining, Italian food, grill, reservation, food",
  openGraph: {
    title: "La Bella Cucina – Fine Dining Restaurant",
    description:
      "Experience exquisite cuisine crafted with passion. Fresh ingredients, bold flavors, unforgettable moments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
