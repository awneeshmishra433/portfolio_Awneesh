import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { PropsWithChildren } from "react";

import { NeuralCanvas } from "@/components/NeuralCanvas";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070913",
};

export const metadata: Metadata = {
  title: "Awneesh Mishra | MERN Developer · Java Microservices & AI/ML",
  description:
    "Portfolio of Awneesh Mishra — B.Tech CSE student at Galgotias College focused on full-stack MERN development, Java/Spring Boot microservices, LLM Agents, RAG pipelines, and PyTorch. 500+ LeetCode problems solved.",
  keywords: [
    "Awneesh Mishra",
    "MERN Stack Developer",
    "Full Stack Developer",
    "Java Developer",
    "Spring Boot",
    "Microservices",
    "AI ML Enthusiast",
    "LLM Agents",
    "RAG",
    "PyTorch",
    "FastAPI",
    "Docker",
    "Kubernetes",
    "Redis",
    "Software Engineering Portfolio",
    "Python",
  ],
  authors: [
    { name: "Awneesh Mishra", url: "https://github.com/awneeshmishra433" },
  ],
  openGraph: {
    title: "Awneesh Mishra | MERN, Java & AI/ML Developer",
    description:
      "Full-stack MERN developer exploring Java/Spring Boot microservices, LLM Agents, RAG pipelines, and PyTorch deep learning — built by Awneesh Mishra.",
    type: "website",
  },
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased text-slate-200 bg-surface selection:bg-violet-500/30">
        {/* Background radial lighting + crisp blueprint grid */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-20 pointer-events-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-grid bg-grid-fade" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[540px] w-[960px] rounded-full bg-violet-600/15 blur-[120px]" />
          <div className="absolute top-[38%] -right-32 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="absolute bottom-[10%] -left-32 h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[120px]" />
        </div>

        {/* Lightweight 2D neural particle canvas */}
        <NeuralCanvas />

        <Navbar />
        <main className="relative z-10 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
