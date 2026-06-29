import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Profecías Incumplidas — La línea del tiempo de los que anunciaron el fin de los programadores",
  description: "Desde que ChatGPT apareció, los CEOs de las empresas tecnológicas más grandes del mundo profetizaron el fin de los programadores. Esta es la línea del tiempo de cómo se equivocaron.",
  openGraph: {
    title: "Profecías Incumplidas — La línea del tiempo",
    description: "CEOs que anunciaron el fin de los programadores y cómo la realidad demostró lo contrario.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="bg-zinc-950 text-zinc-100">{children}</body>
    </html>
  );
}
