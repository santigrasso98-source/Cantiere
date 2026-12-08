import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  variable: "--font-sans",
  weight: "300 700",
  display: "swap",
});

const cormorant = localFont({
  src: "./fonts/CormorantGaramond-Variable.woff2",
  variable: "--font-serif",
  weight: "400 700",
  display: "swap",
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
