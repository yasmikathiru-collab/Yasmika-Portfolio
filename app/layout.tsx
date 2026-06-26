import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vignesh Portfolio",
  description:
    "Portfolio of Vignesh N, an AI Engineer focused on Computer Vision, Agentic AI, AI automation, machine learning, and full-stack AI applications.",
  keywords: [
    "Vignesh N",
    "AI Engineer",
    "Agentic AI Developer",
    "Computer Vision Engineer",
    "Python Developer",
    "Machine Learning",
    "AI Automation",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Vignesh N" }],
  creator: "Vignesh N",
  openGraph: {
    title: "Vignesh Portfolio",
    description:
      "AI Engineer specializing in Computer Vision, Agentic AI, Intelligent Automation, and full-stack AI applications.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${manrope.variable} min-h-screen antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
