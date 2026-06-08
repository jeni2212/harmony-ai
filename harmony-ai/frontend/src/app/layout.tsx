import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harmony AI – AI Music Generator",
  description:
    "Generate stunning music with AI. Choose your genre, mood, and style — Harmony AI creates unique tracks instantly.",
  keywords: ["AI music", "music generator", "MusicGen", "lo-fi", "EDM", "Tamil folk"],
  openGraph: {
    title: "Harmony AI",
    description: "AI-powered music generation",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="font-body bg-void-950 text-white antialiased min-h-screen">
        {/* Background mesh */}
        <div className="fixed inset-0 bg-mesh-dark pointer-events-none z-0" />
        <div className="fixed inset-0 bg-gradient-to-br from-void-950 via-void-900 to-void-950 pointer-events-none z-0" />

        {/* Floating orbs */}
        <div className="fixed top-1/4 -left-32 w-96 h-96 rounded-full bg-aurora-600/5 blur-3xl pointer-events-none z-0" />
        <div className="fixed bottom-1/4 -right-32 w-96 h-96 rounded-full bg-neon-purple/5 blur-3xl pointer-events-none z-0" />

        <div className="relative z-10">
          <Navbar />
          <main>{children}</main>
        </div>

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(17,17,37,0.95)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
              fontFamily: "var(--font-dm-sans)",
            },
            success: {
              iconTheme: { primary: "#00ffe1", secondary: "#000" },
            },
            error: {
              iconTheme: { primary: "#ef4444", secondary: "#fff" },
            },
          }}
        />
      </body>
    </html>
  );
}
