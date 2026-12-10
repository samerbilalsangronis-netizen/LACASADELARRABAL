import type { Metadata, Viewport } from "next";
import { Berkshire_Swash, DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { scriptIntro } from "@/components/intro/Intro";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
});

/** Letra de cartel con firuletes, para las frases y los acentos fileteados. */
const swash = Berkshire_Swash({
  variable: "--font-berkshire",
  subsets: ["latin"],
  weight: "400",
});

const dmsans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Casa del Arrabal — Viandas caseras y saludables",
  description:
    "Viandas caseras con verduras de estación, pensadas por nutricionistas. Elegí tu menú semanal, armá tu pedido y disfrutá sin cocinar. El bienestar empieza en casa.",
  icons: { icon: "/brand/isotipo.svg" },
  openGraph: {
    title: "La Casa del Arrabal",
    description: "El bienestar empieza en casa. Viandas caseras y saludables.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1712",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${fraunces.variable} ${swash.variable} ${dmsans.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptIntro }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
