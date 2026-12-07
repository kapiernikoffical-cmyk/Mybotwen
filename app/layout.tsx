import type { Metadata } from "next";
import { Instrument_Serif, Inter, Noto_Sans_Myanmar } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const myanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mm",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif-display",
});

export const metadata: Metadata = {
  title: "SILVERXM — Apps, websites & Telegram bots",
  description:
    "Cybersecurity and development for real business workflows. Apps, websites, and Telegram bots. You keep the source.",
  icons: { icon: "/portrait.jpg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${myanmar.variable} ${serif.variable}`}
    >
      <body className="bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
