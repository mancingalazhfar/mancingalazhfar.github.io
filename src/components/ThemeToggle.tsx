"use client";

import { useEffect, useState } from "react";

// Tombol ganti tema gelap/terang. Pilihan disimpan di browser ("tema" = "gelap" | "terang").
// Kalau belum pernah dipilih, tema ikut pengaturan perangkat.
export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("tema", next ? "gelap" : "terang");
    } catch {
      // abaikan jika penyimpanan browser tidak tersedia
    }
    setDark(next);
  }

  const label = dark ? "Ganti ke tema terang" : "Ganti ke tema gelap";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg ring-1 ring-white/20 transition hover:bg-white/10"
    >
      <span aria-hidden>{dark === null ? "🌓" : dark ? "☀️" : "🌙"}</span>
    </button>
  );
}
