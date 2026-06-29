import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getMercados } from "@/lib/strapi";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FJA — Ingeniería y Arquitectura",
    template: "%s | FJA",
  },
  description:
    "Empresa argentina con presencia internacional que desde 1998 brinda servicios de Ingeniería, Arquitectura, Construction Management, Consultoría, Auditoría y Dirección de Obras.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const mercados = await getMercados().catch(() => []);

  return (
    <html lang="es" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="font-body antialiased bg-white text-neutral-900 min-h-screen flex flex-col">
        <Header mercados={mercados} />
        <main className="flex-1">{children}</main>
        <Footer mercados={mercados} />
      </body>
    </html>
  );
}
