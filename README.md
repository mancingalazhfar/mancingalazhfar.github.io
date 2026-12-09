# 🌊 Mancing Al-Azhfar — Mutiara Laut Gorontalo Utara

Situs statis tentang laut, ikan, mancing, memanah, dan berenang.
Dibuat dengan **Next.js + Tailwind CSS + TypeScript**, lalu di-hosting gratis di **GitHub Pages**.

## Halaman

| Halaman     | Isi                                                                  |
|-------------|----------------------------------------------------------------------|
| `/`         | Halaman utama full page: Mutiara Laut Gorontalo Utara (pulau, aktivitas, rute, konservasi) |
| `/mutiara-laut` | Desa Mutiara Laut, Tomilito: King Iman & para Te, dusun, pulau, fakta unik, **galeri foto otomatis** |
| `/laut`     | Fakta laut, **slider kedalaman laut interaktif**, tips menjaga laut  |
| `/ikan`     | **Ensiklopedia ikan** dengan pencarian & filter kategori/dilindungi  |
| `/mancing`  | Teknik mancing, **checklist perlengkapan** (tersimpan), tips, etika  |
| `/memanah`  | 8 langkah dasar, jenis busur (termasuk Jemparingan), keselamatan     |
| `/berenang` | 4 gaya renang, cara lolos dari arus balik, aman berenang di laut     |

## ✏️ Mengubah isi

- **Nama, judul situs, dan profil** → `src/data/profile.ts`
- **Pulau, statistik, rute di halaman utama** → `src/data/gorut.ts`
- **Foto pulau** → simpan di `public/foto/`, lalu isi `image: "/foto/nama.jpg"` di `src/data/gorut.ts`
- **Foto Mutiara Laut** → taruh di `public/foto/mutiara-laut/`, push, galeri otomatis ter-update (nama file berawalan tanggal = tampil paling depan)
- **King & para Te, dusun, fakta desa** → `src/data/mutiaraLaut.ts`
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

## ⚠️ Yang tampil malah isi README?

Artinya GitHub Pages masih memakai mode **Deploy from a branch**.
Buka **Settings → Pages → Source**, ganti menjadi **GitHub Actions**, lalu buka tab **Actions**
dan jalankan ulang workflow **Deploy ke GitHub Pages** (Run workflow).

## 🌐 Mengganti alamat situs

**Gratis: `mancing-alazhfar.github.io`**
1. Buat organisasi gratis bernama `mancing-alazhfar` di github.com/organizations/new.
2. Pindahkan repo ke organisasi itu (Settings → Danger Zone → Transfer).
3. Ganti nama repo menjadi `mancing-alazhfar.github.io` (Settings → General → Repository name).
4. Settings → Pages → Source → GitHub Actions, lalu Run workflow.

**Berbayar: domain sendiri, mis. `mancing-alazhfar.io`**
1. Beli domainnya di registrar (Niagahoster, Namecheap, Cloudflare, dll.).
2. Buat file `public/CNAME` berisi satu baris: `mancing-alazhfar.io`
3. Di pengaturan DNS registrar, tambahkan 4 record **A** untuk `@`:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   serta record **CNAME** `www` → `USERNAME.github.io`
4. Repo → Settings → Pages → **Custom domain**: isi `mancing-alazhfar.io` → Save.
5. Setelah DNS aktif (bisa beberapa jam), centang **Enforce HTTPS**.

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
