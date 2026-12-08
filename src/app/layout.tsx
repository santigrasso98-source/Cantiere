import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Cantiere | Arquitectura & Construcción",
  description: "Cantiere es un estudio de arquitectura y construcción especializado en residencias minimalistas de alta gama y espacios comerciales en Argentina. Descubrí nuestra visión y portfolio en cantiere.com.ar.",
  keywords: "Arquitectura, Construcción, Casa Minimalista, Villa Moderna, Estudio de Diseño, Argentina",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${cormorant.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
