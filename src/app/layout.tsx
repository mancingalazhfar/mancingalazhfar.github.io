import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: profile.siteTitle, template: `%s — ${profile.siteTitle}` },
  description: profile.tagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main>{children}</main>
        <footer className="mt-12 bg-sky-950 py-8 text-center text-sm text-sky-200">
          <p>🐚 {profile.siteTitle} · dibuat oleh {profile.name}</p>
          <p className="mt-1 text-xs text-sky-400">Next.js · Tailwind CSS · TypeScript · GitHub Pages</p>
        </footer>
      </body>
    </html>
  );
}
