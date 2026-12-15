import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, Home, Search, Grid } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | AIPromptNest",
  description: "The page you are looking for could not be found. Explore our free Gemini AI and ChatGPT image prompt library.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen mesh-gradient text-foreground flex flex-col justify-between">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 md:px-8 pt-36 pb-24 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          Error 404
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white">
            Page Not Found
          </h1>
          <p className="text-foreground/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            The page or prompt you are looking for might have been moved, renamed, or no longer exists. Use the links below to explore our AI prompt library.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-lg shadow-primary/25 transition-all hover:scale-[1.02]"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/browse"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-sm font-bold transition-all"
          >
            <Search className="w-4 h-4" />
            Browse Prompts
          </Link>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-sm font-bold transition-all"
          >
            <Grid className="w-4 h-4" />
            View Categories
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}

