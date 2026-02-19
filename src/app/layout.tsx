import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Tu Oficina Ideal 2026 | Escritorios Elevables & Sillas Ergonómicas",
    template: "%s | Tu Oficina Ideal 2026"
  },
  description: "Mejora tu salud y productividad con los mejores escritorios elevables (standing desks), sillas ergonómicas y setups de oficina en casa recomendados para 2026.",
  keywords: ["oficina en casa", "sillas ergonómicas", "escritorios elevables", "teletrabajo", "home office 2026", "standing desk español", "ergonomía", "setup productivo"],
  authors: [{ name: "Tu Oficina Ideal Team" }],
  creator: "Tu Oficina Ideal",
  publisher: "Tu Oficina Ideal",
  metadataBase: new URL('https://tu-oficina-ideal.com'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Tu Oficina Ideal | Especialistas en Ergonomía y Home Office",
    description: "Guías expertas para configurar tu espacio de trabajo definitivo. Análisis de escritorios de pie y sillas de alta gama.",
    url: 'https://tu-oficina-ideal.com',
    siteName: "Tu Oficina Ideal",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tu Oficina Ideal 2026",
    description: "Consigue el setup de escritorio elevable y silla ergonómica perfecto para tu salud.",
    creator: "@tuoficinaideal",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
