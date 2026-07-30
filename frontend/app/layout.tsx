import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CosmicBackground } from "@/components/sections/cosmic-background";
import { MouseGlow } from "@/components/effects/mouse-glow";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { LoadingScreen } from "@/components/effects/loading-screen";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ekwoge Prosper | Full Stack Software Engineer",
    template: "%s | Ekwoge Prosper",
  },
  description:
    "Full Stack Software Engineer specializing in building premium web applications, business systems, SaaS platforms, and user-focused products.",
  openGraph: {
    title: "Ekwoge Prosper | Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer specializing in modern, scalable digital experiences.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable} font-sans bg-[#050505]`}>
        <LoadingScreen />
        <ScrollProgress />
        <CosmicBackground />
        <MouseGlow />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(20, 20, 30, 0.95)",
              color: "#e2e8f0",
              border: "1px solid rgba(139, 92, 246, 0.2)",
              borderRadius: "0.75rem",
              backdropFilter: "blur(10px)",
            },
          }}
        />
      </body>
    </html>
  );
}
