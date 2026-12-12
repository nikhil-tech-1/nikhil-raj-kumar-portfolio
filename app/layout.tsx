import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { LoadingScreen } from "@/components/LoadingScreen";
import { BackToTop } from "@/components/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nikhil Raj Kumar — Creative Developer Portfolio",
  description:
    "Personal 3D developer portfolio of Nikhil Raj Kumar — B.Tech CSE student at Vivekananda Global University (VGU), building modern web experiences, cloud solutions, and creative technology.",
  keywords: [
    "Nikhil Raj Kumar",
    "Creative Developer",
    "Software Developer Portfolio",
    "Vivekananda Global University",
    "Google Cloud Platform",
    "Next.js Three.js Portfolio",
  ],
  authors: [{ name: "Nikhil Raj Kumar" }],
  openGraph: {
    title: "Nikhil Raj Kumar — Creative Developer Portfolio",
    description:
      "I build modern digital experiences by combining technology, creativity and innovative ideas.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Raj Kumar — Creative Developer Portfolio",
    description:
      "I build modern digital experiences by combining technology, creativity and innovative ideas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07080D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-obsidian font-sans text-white antialiased selection:bg-electric/40 selection:text-white">
        <LoadingScreen />
        <ScrollProgress />
        <CustomCursor />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}

