import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import MotionProvider from "@/components/motion/motion-provider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Profecías Incumplidas — La línea del tiempo de los que anunciaron el fin de los programadores",
  description:
    "Desde que ChatGPT irrumpió en 2022, los CEOs de las tecnológicas más grandes del mundo profetizaron el fin de los programadores. Esta es la cronología de cómo se equivocaron, y del negocio que había detrás de cada profecía.",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    title: "Profecías Incumplidas — La línea del tiempo",
    description:
      "12 predicciones sobre el fin de los programadores, el negocio detrás de cada una y la realidad que las desmintió.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(!t){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`,
          }}
        />
      </head>
      <body className="bg-ink text-bone">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
