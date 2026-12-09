"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { hobbies, profile } from "@/data/profile";

export default function Navbar() {
  const pathname = usePathname().replace(/\/$/, "") || "/";

  return (
    <header className="sticky top-0 z-20 border-b border-sky-100 bg-white/80 backdrop-blur dark:border-sky-950 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
        <Link href="/" className="shrink-0 text-lg font-bold tracking-tight text-sky-900 dark:text-sky-100">
          🌊 {profile.siteTitle}
        </Link>
        <ul className="ml-auto flex gap-1 overflow-x-auto text-sm">
          {hobbies.map((h) => {
            const active = pathname === h.href;
            return (
              <li key={h.href}>
                <Link
                  href={h.href}
                  className={`block whitespace-nowrap rounded-full px-3 py-1.5 transition ${
                    active
                      ? "bg-sky-600 text-white"
                      : "text-slate-600 hover:bg-sky-50 dark:text-slate-300 dark:hover:bg-sky-950"
                  }`}
                >
                  <span className="sm:hidden">{h.emoji}</span>
                  <span className="hidden sm:inline">{h.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
