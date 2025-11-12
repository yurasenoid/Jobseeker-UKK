import type { Metadata } from "next";
import localFont from "next/font/local";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"], // normal → bold
});

const airone = localFont({
  src: "./fonts/AironeFont-Demo.ttf",
  variable: "--font-display",
  weight: "300",
  style: "normal",
});

export const metadata: Metadata = {
  title: "Hebbin - Temukan Pekerjaan Impianmu",
  description: "UKK RPL 2024 - Aplikasi Pencarian Kerja Hebbin",
  icons: {
    icon: "/logo-icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${instrumentSans.variable} ${airone.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
