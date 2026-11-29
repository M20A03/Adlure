import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "ADLURE — UK Growth, Branding & Global Expansion Agency",
  description:
    "Adlure is a UK-based creative growth agency helping local businesses and international brands build modern presence with strategy, branding, and execution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${jakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FAFAFA] text-[#111827] font-sans selection:bg-[#1B7A4E]/15 selection:text-[#111827] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
