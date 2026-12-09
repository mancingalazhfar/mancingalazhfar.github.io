# 🌊 Anak Laut — Situs Pribadi Pecinta Laut

Situs statis tentang laut, ikan, mancing, memanah, dan berenang.
Dibuat dengan **Next.js + Tailwind CSS + TypeScript**, lalu di-hosting gratis di **GitHub Pages**.

## Halaman

| Halaman     | Isi                                                                  |
|-------------|----------------------------------------------------------------------|
| `/`         | Hero dengan ombak & ikan bergerak, profil, kartu hobi                |
| `/laut`     | Fakta laut, **slider kedalaman laut interaktif**, tips menjaga laut  |
| `/ikan`     | **Ensiklopedia ikan** dengan pencarian & filter kategori/dilindungi  |
| `/mancing`  | Teknik mancing, **checklist perlengkapan** (tersimpan), tips, etika  |
| `/memanah`  | 8 langkah dasar, jenis busur (termasuk Jemparingan), keselamatan     |
| `/berenang` | 4 gaya renang, cara lolos dari arus balik, aman berenang di laut     |

## ✏️ Mengubah isi

- **Nama, judul situs, dan profil** → `src/data/profile.ts`
- **Daftar ikan** → `src/data/fish.ts` (tinggal tambah objek baru)
- **Isi tiap halaman** → `src/app/<nama-halaman>/page.tsx`

## Menjalankan di komputer

Butuh **Node.js 20.9+**.

```bash
npm install
npm run dev
```

Buka http://localhost:3000

Untuk mengecek hasil build statis: `npm run build`, lalu `npm start` (hasilnya ada di folder `out/`).

## 🚀 Hosting di GitHub Pages

1. Buat repo baru di GitHub, misalnya `situs-laut`.
2. Upload kodenya:
   ```bash
   git init
   git add .
   git commit -m "Situs laut pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME/situs-laut.git
   git push -u origin main
   ```
3. Di repo GitHub buka **Settings → Pages**, lalu di bagian **Source** pilih **GitHub Actions**.
4. Tunggu 1–2 menit (lihat progresnya di tab **Actions**). Situsmu akan tampil di:
   `https://USERNAME.github.io/situs-laut/`

Setiap kali kamu `git push`, situs akan otomatis diperbarui.

> 💡 Jika nama repo-nya `USERNAME.github.io`, situs akan tampil langsung di
> `https://USERNAME.github.io/` tanpa nama repo di belakangnya.

## Teknologi (sesuai roadmap)

- **Fundamentals:** HTML, CSS (animasi ombak, gelembung, ikan), JavaScript
- **Framework:** Next.js (static export) + React + Tailwind CSS
- **Other skills:** TypeScript
- **Version control:** Git + GitHub
- **Deployment:** GitHub Pages via GitHub Actions

## Ide pengembangan

- Halaman **Jurnal Mancing** berisi foto & catatan tiap trip (taruh foto di `public/`)
- Galeri foto bawah laut
- Kalender pasang surut atau fase bulan
- Kuis tebak ikan
