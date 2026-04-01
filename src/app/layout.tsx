import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Friseur Vokuhila Berlin | Premium Barber & Styling",
  description:
    "Dein Premium Barber in Berlin. Exklusive Haarschnitte, Bart-Styling und Grooming in stilvollem Ambiente. Jetzt online Termin buchen.",
  openGraph: {
    title: "Friseur Vokuhila Berlin | Premium Barber & Styling",
    description:
      "Dein Premium Barber in Berlin. Exklusive Haarschnitte, Bart-Styling und Grooming.",
    type: "website",
    locale: "de_DE",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] grain">
        {children}
      </body>
    </html>
  );
}
