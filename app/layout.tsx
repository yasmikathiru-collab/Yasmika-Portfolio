import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yasmika T | AI & Data Science Portfolio",
  description:
    "Yasmika T — B.Tech Artificial Intelligence & Data Science undergraduate, AI/ML enthusiast, Data Analytics enthusiast, and Business Analyst Intern.",
  keywords: [
    "Yasmika T",
    "Artificial Intelligence",
    "Data Science",
    "AI ML",
    "Generative AI",
    "Data Analytics",
    "Business Analyst",
    "Portfolio",
  ],
  authors: [{ name: "Yasmika T" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}