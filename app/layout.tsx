import type { Metadata } from "next";
import { Geist, Geist_Mono, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import SquareGridBackground from "@/components/layout/SquareGridBackground";
import LazyAudioVisualizer from "@/components/layout/LazyAudioVisualizer";
import { AudioProvider } from "@/components/layout/AudioContext";
import OverlayBanner from "@/components/layout/OverlayBanner";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const robotoCondensed = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

import { constructMetadata } from "@/constants/MetaData";

export const metadata: Metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${robotoCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#ffede0]">
        <AudioProvider>
          <OverlayBanner />
          <Navbar />
          <SquareGridBackground />
          {children}
          <LazyAudioVisualizer />
        </AudioProvider>
        <Footer />
      </body>
    </html>
  );
}