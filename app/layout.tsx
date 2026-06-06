import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kedai Ayam Beringas — Ayam Geprek & Sambal Bakar Bojongsoang",
  description:
    "Kedai Ayam Beringas di Bojongsoang, Bandung. Ayam geprek, sambal bakar khas, dan menu favorit dengan harga terjangkau mulai Rp 15.000. Kunjungi kami sekarang!",
  openGraph: {
    title: "Kedai Ayam Beringas — Ayam Geprek & Sambal Bakar Bojongsoang",
    description:
      "Ayam geprek & sambal bakar khas Bojongsoang, Bandung. Rasa pedas yang bikin ketagihan!",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
