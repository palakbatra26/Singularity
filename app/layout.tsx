import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Singularity | AI Workspace",
  description: "A cinematic AI workspace for multi-model interactions and knowledge absorption.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${orbitron.variable} antialiased`}
    >
      <body className="min-h-screen text-white relative">
        <div className="glow-bg top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-[#9ebaff]"></div>
        <div className="glow-bg bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-[#b6e5ed]" style={{animationDelay: '2s'}}></div>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
