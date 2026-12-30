import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PublicShell } from "@/components/PublicShell";

const inter = Inter({
  variable: "--font-sans-custom",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-custom",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TECHUNIV — Services Informatiques, R&D & Apprentissage en Ligne",
    template: "%s | TECHUNIV",
  },
  description:
    "TECHUNIV accompagne la transformation digitale des organisations : développement logiciel sur mesure, recherche & développement, blog technique interactif et formations présentiel, en ligne ou hybrides.",
  keywords: [
    "TECHUNIV",
    "services informatiques",
    "transformation digitale",
    "R&D",
    "e-learning",
    "formation hybride",
    "développement web",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-slate-50 text-slate-900 selection:bg-sky-200 selection:text-slate-950">
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
