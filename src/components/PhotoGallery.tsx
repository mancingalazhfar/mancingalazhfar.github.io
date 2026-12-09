import type { Photo } from "@/lib/photos";
import { withBase } from "@/lib/basePath";

const placeholders = [
  { label: "Pulau Huha", gradient: "from-cyan-300 via-sky-500 to-blue-800" },
  { label: "Perahu sang King", gradient: "from-amber-200 via-orange-400 to-rose-700" },
  { label: "Senja di Laut Sulawesi", gradient: "from-fuchsia-300 via-orange-400 to-indigo-900" },
];

export default function PhotoGallery({ photos, limit }: { photos: Photo[]; limit?: number }) {
  const shown = limit ? photos.slice(0, limit) : photos;

  if (shown.length === 0) {
    return (
      <div>
        <div className="grid gap-4 sm:grid-cols-3">
          {placeholders.map((p) => (
            <div key={p.label} className={`relative h-48 overflow-hidden rounded-3xl bg-gradient-to-b ${p.gradient}`}>
              <svg viewBox="0 0 400 220" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
                <circle cx="310" cy="60" r="24" fill="rgba(255,255,255,0.7)" />
                <path d="M120 170 Q200 120 280 170 Z" fill="#166534" opacity="0.85" />
                <path d="M0 185 Q50 175 100 185 T200 185 T300 185 T400 185 V220 H0 Z" fill="rgba(255,255,255,0.35)" />
              </svg>
              <p className="absolute bottom-3 left-4 text-sm font-medium text-white drop-shadow">{p.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">
          📷 Foto asli segera hadir! Taruh foto di folder <code>public/foto/mutiara-laut/</code>, push, dan galeri ini otomatis ter-update.
        </p>
      </div>
    );
  }

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {shown.map((p) => (
        <figure key={p.src} className="mb-4 break-inside-avoid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase(p.src)} alt={p.caption} loading="lazy" className="w-full object-cover" />
          <figcaption className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
