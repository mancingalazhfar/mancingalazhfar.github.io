// Dibaca saat build (bukan di browser): mencari semua foto di public/foto/<folder>/
// sehingga galeri otomatis ter-update setiap kali foto baru di-push.
import fs from "node:fs";
import path from "node:path";

export type Photo = { src: string; caption: string };

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

function toCaption(file: string): string {
  const base = file
    .replace(/\.[^.]+$/, "")
    .replace(/^\d{4}[-_]\d{2}[-_]\d{2}[-_ ]?/, "") // buang tanggal di depan nama file
    .replace(/[-_]+/g, " ")
    .trim();
  return base ? base.charAt(0).toUpperCase() + base.slice(1) : "Mutiara Laut";
}

export function getPhotos(folder: string): Photo[] {
  const dir = path.join(process.cwd(), "public", "foto", folder);
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir);
  } catch {
    return [];
  }
  return files
    .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
    .sort((a, b) => b.localeCompare(a)) // nama berawalan tanggal → terbaru duluan
    .map((f) => ({ src: `/foto/${folder}/${encodeURIComponent(f)}`, caption: toCaption(f) }));
}
