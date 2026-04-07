import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { TripProvider } from "@/context/TripContext";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Travel Planner",
  description: "Plan your trips with day-by-day itineraries, packing lists, and budget tracking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <TripProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </TripProvider>
      </body>
    </html>
  );
}
