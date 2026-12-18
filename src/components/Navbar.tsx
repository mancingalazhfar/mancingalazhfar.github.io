"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { hobbies, profile } from "@/data/profile";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname().replace(/\/$/, "") || "/";

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/75 text-white backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="pearl inline-block h-6 w-6" aria-hidden />
          <span className="font-display text-lg font-semibold tracking-wide">{profile.siteTitle}</span>
        </Link>
        <ul className="ml-auto flex gap-1 overflow-x-auto text-sm">
          {hobbies.map((h) => {
            const active = pathname === h.href;
            return (
              <li key={h.href}>
                <Link
                  href={h.href}
                  className={`block whitespace-nowrap rounded-full px-3 py-1.5 transition ${
                    active ? "bg-white text-slate-900" : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="sm:hidden">{h.emoji}</span>
                  <span className="hidden sm:inline">{h.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}
