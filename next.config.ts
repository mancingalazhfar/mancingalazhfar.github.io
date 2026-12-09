import type { NextConfig } from "next";

// Diisi otomatis oleh GitHub Actions:
//  - "/nama-repo" untuk alamat username.github.io/nama-repo
//  - "" (kosong) untuk repo username.github.io atau domain sendiri (ada file public/CNAME)
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Hasil build berupa HTML/CSS/JS biasa di folder "out" → bisa di-hosting di GitHub Pages.
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
