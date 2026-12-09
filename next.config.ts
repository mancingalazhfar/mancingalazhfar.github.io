import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hasil build berupa HTML/CSS/JS biasa di folder "out" → bisa di-hosting di GitHub Pages.
  output: "export",
  // Diisi otomatis oleh GitHub Actions, mis. "/situs-laut". Kosong saat development.
  basePath: process.env.PAGES_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
