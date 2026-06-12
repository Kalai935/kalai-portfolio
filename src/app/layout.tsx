import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/ui/Navbar";
import AurumBackground from "@/components/ui/AurumBackground";
import LoadGate from "@/components/ui/LoadGate";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Kalai Muthu — AI Engineer",
  description:
    "AI Engineer building production-grade systems: voice automation agents, real-time EEG neuroscience platforms, and enterprise RAG pipelines. Based in Chennai, India.",
  keywords: [
    "AI Engineer",
    "Kalai Muthu",
    "RAG",
    "GraphRAG",
    "Voice AI",
    "Full Stack Developer",
    "Chennai",
  ],
  openGraph: {
    title: "Kalai Muthu — AI Engineer",
    description:
      "Production-grade AI systems: voice agents, neuroscience platforms, enterprise RAG.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 670 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalai Muthu — AI Engineer",
    description:
      "Production-grade AI systems: voice agents, neuroscience platforms, enterprise RAG.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${grotesk.variable} ${serif.variable} ${mono.variable} font-sans bg-background text-foreground relative`}
      >
        <div className="noise-overlay" />
        {/* Persistent scroll-reactive 3D field — mounts early so WebGL warms up behind the preloader */}
        <AurumBackground />
        <SmoothScroll>
          <Cursor />
          <LoadGate>
            <Navbar />
            {children}
          </LoadGate>
        </SmoothScroll>
      </body>
    </html>
  );
}
