import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google"; // Import Orbitron for headings
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import Hero3D from "@/components/sections/Hero3D";
import Navbar from "@/components/ui/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "Kalai Muthu | Creative Developer",
  description: "Portfolio of Kalai Muthu - Coding the Future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${orbitron.variable} font-sans bg-background text-foreground relative overflow-hidden`}>
        <div className="noise-overlay" />
        <SmoothScroll>
          <Cursor />
          <Hero3D />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
