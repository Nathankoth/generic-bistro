import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/constants/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Generic Bistro · Premium Fast Food Restaurant in Somolu, Lagos",
  description: SITE.description,
  keywords: [
    "Generic Bistro",
    "fast food Lagos",
    "restaurant Somolu",
    "burgers Lagos",
    "shawarma Somolu",
    "food delivery Lagos",
    "Chowdeck",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: "Generic Bistro · Premium Fast Food in Somolu, Lagos",
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1568901346715-4234de33506d?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Generic Bistro Premium Fast Food",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Generic Bistro · Premium Fast Food in Somolu, Lagos",
    description: SITE.description,
    images: [
      "https://images.unsplash.com/photo-1568901346715-4234de33506d?w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090909",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable} scroll-smooth`}
    >
      <head>
        <JsonLd />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
