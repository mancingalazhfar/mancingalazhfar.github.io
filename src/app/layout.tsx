import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { hobbies, profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

const themeScript = `(function(){try{var t=localStorage.getItem("tema");var d=t?t==="gelap":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export const metadata: Metadata = {
  title: { default: `${profile.siteTitle} — Mutiara Laut Gorontalo Utara`, template: `%s — ${profile.siteTitle}` },
  description: profile.tagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        {/* Pasang tema sebelum halaman tampil, supaya tidak berkedip */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main>{children}</main>

        <footer className="bg-slate-950 text-slate-400">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
            <div>
              <p className="font-display text-xl text-white">{profile.siteTitle}</p>
              <p className="mt-2 text-sm leading-relaxed">{profile.tagline}</p>
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Jelajahi</p>
              <ul className="space-y-1.5 text-sm">
                {hobbies.map((h) => (
                  <li key={h.href}>
                    <Link href={h.href} className="hover:text-cyan-300">
                      {h.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Lokasi</p>
              <p className="text-sm leading-relaxed">
                Kabupaten Gorontalo Utara
                <br />
                Provinsi Gorontalo, Indonesia
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 py-5 text-center text-xs">
            © {new Date().getFullYear()} {profile.siteTitle} · dibuat oleh {profile.name}
          </div>
        </footer>
      </body>
    </html>
  );
}
