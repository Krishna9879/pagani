import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const rajdhani = Rajdhani({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani",
});

export const metadata: Metadata = {
  title: "Pagani Zonda R | Showcase",
  description: "Experience the Pagani Zonda R — the apex predator of the track.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="antialiased selection:bg-pagani-gold selection:text-white font-sans bg-[#e8e8e8] text-pagani-black" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
