import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // ── Core ──────────────────────────────────────────────
  title: {
    default: "Voyager AI — Plan Smarter Journeys with AI",
    template: "%s | Voyager AI",
  },
  description:
    "Generate personalized day-wise travel itineraries instantly using Gemini AI. Enter your destination, budget & interests — get a full plan in seconds.",
  keywords: [
    "AI travel planner",
    "travel itinerary generator",
    "Gemini AI travel",
    "trip planner AI",
    "personalized itinerary",
    "travel planning app",
  ],
  authors: [{ name: "Akshay Parekh", url: "https://akshay-dev.vercel.app" }],
  creator: "Akshay Parekh",

  // ── Canonical URL (change to your domain when deployed) ──
  metadataBase: new URL("https://voyager-ai-lilac.vercel.app"),
  alternates: { canonical: "/" },

  // ── Open Graph (WhatsApp, Facebook previews) ──────────
  openGraph: {
    title: "Voyager AI — Plan Smarter Journeys with AI",
    description:
      "Generate personalized travel itineraries instantly using Gemini AI.",
    url: "https://voyager-ai-lilac.vercel.app",
    siteName: "Voyager AI",
    images: [
      {
        url: "/og-image.png", // 1200×630px image in /public folder
        width: 1200,
        height: 630,
        alt: "Voyager AI — AI Travel Planner",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // ── Twitter card ──────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "Voyager AI — Plan Smarter Journeys",
    description: "AI-powered travel itineraries in seconds.",
    images: ["/og-image.png"],
    creator: "@yourhandle", // optional
  },

  // ── Robots ────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },

  // ── Icons (see Logo section below) ───────────────────
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="noise-overlay min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}