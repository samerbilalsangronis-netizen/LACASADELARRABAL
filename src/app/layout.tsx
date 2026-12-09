import type { Metadata, Viewport } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { scriptIntro } from "@/components/intro/Intro";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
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
  themeColor: "#0E2A22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${garamond.variable} ${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptIntro }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
