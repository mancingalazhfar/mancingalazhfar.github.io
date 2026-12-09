import Link from "next/link";
import Waves from "@/components/Waves";
import { activities, islands, route, stats, type Island } from "@/data/gorut";
import { profile } from "@/data/profile";
import { crew, king } from "@/data/mutiaraLaut";
import PhotoGallery from "@/components/PhotoGallery";
import { withBase } from "@/lib/basePath";
import { getPhotos } from "@/lib/photos";

const bubbles = [
  { left: "6%", size: 10, duration: 9, delay: 0 },
  { left: "18%", size: 16, duration: 12, delay: 2 },
  { left: "35%", size: 8, duration: 8, delay: 1 },
  { left: "52%", size: 12, duration: 14, delay: 5 },
  { left: "68%", size: 14, duration: 11, delay: 3 },
  { left: "82%", size: 9, duration: 10, delay: 0.5 },
  { left: "93%", size: 12, duration: 13, delay: 4 },
];

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-cyan-300" : "text-cyan-700 dark:text-cyan-400"}`}>
      {children}
    </p>
  );
}

function IslandVisual({ island }: { island: Island }) {
  if (island.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={withBase(island.image)}
        alt={island.name}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
    );
  }
  // Ilustrasi pulau jika belum ada foto
  return (
    <div className={`relative h-full w-full bg-gradient-to-b ${island.gradient}`}>
      <svg viewBox="0 0 400 220" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <circle cx="320" cy="55" r="22" fill="rgba(255,255,255,0.75)" />
        <ellipse cx="200" cy="175" rx="120" ry="24" fill="#fde68a" opacity="0.9" />
        <path d="M110 172 Q200 110 290 172 Z" fill="#15803d" opacity="0.9" />
        <path d="M185 150 q4 -40 10 -62" stroke="#78350f" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M195 88 q-30 -4 -45 14 M195 88 q28 -8 44 8 M195 88 q-12 -22 -34 -24 M195 88 q14 -20 34 -18" stroke="#16a34a" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M0 190 Q50 180 100 190 T200 190 T300 190 T400 190 V220 H0 Z" fill="rgba(255,255,255,0.35)" />
      </svg>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative -mt-[57px] flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-sky-500 via-blue-800 to-slate-950 text-white">
        <div className="light-rays pointer-events-none absolute inset-0" />
        {bubbles.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={{ left: b.left, width: b.size, height: b.size, animationDuration: `${b.duration}s`, animationDelay: `${b.delay}s` }}
          />
        ))}
        <span className="swim top-[62%] text-2xl opacity-80" style={{ animationDuration: "24s" }}>🐟</span>
        <span className="swim top-[74%] text-xl opacity-70" style={{ animationDuration: "32s", animationDelay: "6s" }}>🐠</span>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-32 pt-28 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow light>Gorontalo Utara · Laut Sulawesi</Eyebrow>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-7xl">
              Mutiara Laut
              <span className="block bg-gradient-to-r from-white via-cyan-200 to-sky-300 bg-clip-text italic text-transparent">
                Gorontalo Utara
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sky-100/90">
              Gugusan pulau berpasir putih, air sebening kaca, dan terumbu karang di pesisir utara Sulawesi.
              Tempat terbaik untuk mancing, berenang, dan menyatu dengan laut.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#pulau" className="rounded-full bg-white px-6 py-3 font-medium text-slate-900 shadow-lg shadow-sky-900/30 transition hover:bg-cyan-50">
                Jelajahi pulau
              </a>
              <Link href="/mancing" className="rounded-full px-6 py-3 font-medium text-white ring-1 ring-white/40 transition hover:bg-white/10">
                Tips mancing →
              </Link>
            </div>
          </div>

          <div className="relative mx-auto hidden aspect-square w-72 lg:block">
            <div className="absolute inset-0 rounded-full border border-white/15" />
            <div className="absolute inset-8 rounded-full border border-white/10" />
            <div className="pearl absolute inset-20" />
            <p className="absolute -bottom-2 w-full text-center text-xs uppercase tracking-[0.3em] text-sky-200/70">
              Mutiara di ujung utara
            </p>
          </div>
        </div>

        <a href="#tentang" className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-widest text-sky-200/80 sm:block">
          Gulir ↓
        </a>
        <Waves className="fill-slate-50 dark:fill-slate-950" />
      </section>

      {/* ───────── STATISTIK ───────── */}
      <section className="relative z-10 mx-auto -mt-6 max-w-6xl px-4">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/5 ring-1 ring-slate-200 lg:grid-cols-4 dark:bg-slate-900 dark:ring-slate-800">
          {stats.map((s) => (
            <div key={s.label} className="border-slate-100 p-6 odd:border-r lg:border-r lg:last:border-r-0 dark:border-slate-800">
              <dt className="text-xs text-slate-500">{s.label}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-sky-900 dark:text-sky-100">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ───────── TENTANG ───────── */}
      <section id="tentang" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-4 py-24 lg:grid-cols-2">
        <div>
          <Eyebrow>Tentang Gorontalo Utara</Eyebrow>
          <h2 className="font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-white">
            Pesisir utara yang menghadap Laut Sulawesi
          </h2>
        </div>
        <div className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400">
          <p>
            Kabupaten Gorontalo Utara membentang di sepanjang pesisir utara Provinsi Gorontalo, dengan Kwandang
            sebagai ibu kotanya. Di depannya terhampar Laut Sulawesi dengan untaian pulau kecil yang memukau.
          </p>
          <p>
            Pusat wisata baharinya ada di <strong className="text-slate-900 dark:text-white">Ponelo Kepulauan</strong>, satu-satunya
            kecamatan kepulauan di kabupaten ini. Dari sini, perahu nelayan siap mengantar ke Saronde, Mohinggito,
            Bogisa, dan pulau-pulau lainnya.
          </p>
        </div>
      </section>

      {/* ───────── DESA MUTIARA LAUT ───────── */}
      <section id="mutiara-laut" className="scroll-mt-16 bg-gradient-to-br from-cyan-50 via-white to-amber-50 py-24 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <Eyebrow>Desa Mutiara Laut · Tomilito</Eyebrow>
              <h2 className="font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-white">
                Kerajaan kecil di pinggir Laut Sulawesi 👑
              </h2>
            </div>
            <div className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Di desa Mutiara Laut bertakhta <strong className="text-slate-900 dark:text-white">{king.name}</strong>, {king.title}, bersama
                sembilan sobat setianya. Tiga dusun, tiga pulau (salah satunya Pulau Huha), dan penduduk paling sedikit
                se-Kecamatan Tomilito. Kecil-kecil cabe rawit! 🌶️
              </p>
              <p className="flex flex-wrap gap-2">
                {crew.map((name) => (
                  <span key={name} className="rounded-full bg-white px-3 py-1 text-xs text-sky-800 ring-1 ring-sky-100 dark:bg-sky-950 dark:text-sky-200 dark:ring-sky-900">
                    {name}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <div className="mt-10">
            <PhotoGallery photos={getPhotos("mutiara-laut")} limit={3} />
          </div>
          <Link
            href="/mutiara-laut"
            className="mt-8 inline-block rounded-full bg-slate-900 px-6 py-3 font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900"
          >
            Kenalan sama King Iman & para Te →
          </Link>
        </div>
      </section>

      {/* ───────── PULAU ───────── */}
      <section id="pulau" className="scroll-mt-16 bg-slate-100 py-24 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Destinasi</Eyebrow>
              <h2 className="font-display text-4xl font-semibold text-slate-900 dark:text-white">Gugusan pulau</h2>
            </div>
            <p className="max-w-md text-sm text-slate-500">
              Setiap pulau punya karakter sendiri, dari pasir putih yang ramai pengunjung sampai cagar alam yang masih sunyi.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {islands.map((island, i) => (
              <article
                key={island.name}
                className={`group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900 dark:ring-slate-800 ${
                  i === 0 ? "sm:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <div className={`overflow-hidden ${i === 0 ? "h-64 lg:h-[420px]" : "h-44"}`}>
                  <IslandVisual island={island} />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">{island.tag}</p>
                  <h3 className={`mt-1 font-display font-semibold text-slate-900 dark:text-white ${i === 0 ? "text-3xl" : "text-xl"}`}>
                    {island.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{island.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {island.highlights.map((h) => (
                      <span key={h} className="rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── AKTIVITAS ───────── */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="mb-12 text-center">
          <Eyebrow>Aktivitas</Eyebrow>
          <h2 className="font-display text-4xl font-semibold text-slate-900 dark:text-white">Yang bisa dilakukan</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((a) => (
            <Link
              key={a.title}
              href={a.href}
              className="group rounded-3xl p-7 ring-1 ring-slate-200 transition hover:bg-slate-900 hover:text-white hover:ring-slate-900 dark:ring-slate-800 dark:hover:bg-white dark:hover:text-slate-900"
            >
              <span className="text-4xl">{a.emoji}</span>
              <h3 className="mt-5 font-display text-xl font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 group-hover:text-slate-300 dark:group-hover:text-slate-600">{a.desc}</p>
              <span className="mt-5 inline-block text-sm font-medium text-cyan-600">Selengkapnya →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── CARA KE SANA ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-slate-950 to-slate-950 py-24 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <Eyebrow light>Rute perjalanan</Eyebrow>
          <h2 className="font-display text-4xl font-semibold">Cara menuju ke sana</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {route.map((r, i) => (
              <li key={r.title} className="relative">
                <span className="font-display text-5xl font-semibold text-white/15">0{i + 1}</span>
                <div className="mt-2 h-px w-full bg-gradient-to-r from-cyan-400 to-transparent" />
                <h3 className="mt-4 text-lg font-semibold">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{r.desc}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-xs text-slate-500">
            Waktu tempuh hanyalah perkiraan. Tanyakan jadwal dan tarif perahu kepada nelayan atau pengelola wisata setempat.
          </p>
        </div>
      </section>

      {/* ───────── JAGA LAUT ───────── */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-24 lg:grid-cols-2">
        <div>
          <Eyebrow>Konservasi</Eyebrow>
          <h2 className="font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-white">
            Mutiara yang harus dijaga bersama
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
            Sampah plastik yang terbawa arus dan rusaknya terumbu karang menjadi tantangan bagi pesisir Gorontalo Utara.
            Warga Ponelo Kepulauan juga terus menanam mangrove untuk melindungi pantai mereka.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            ["🧴", "Bawa pulang sampahmu, terutama plastik dan senar pancing."],
            ["🪸", "Jangan menginjak atau mengambil karang."],
            ["🐋", "Jangan mengganggu satwa dilindungi seperti hiu paus dan penyu."],
            ["📝", "Urus izin sebelum masuk kawasan cagar alam."],
          ].map(([emoji, text]) => (
            <li key={text} className="rounded-2xl bg-emerald-50 p-5 text-sm leading-relaxed text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-100">
              <span className="mb-2 block text-2xl">{emoji}</span>
              {text}
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── PENUTUP / KONTAK ───────── */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-600 to-blue-900 px-8 py-16 text-center text-white sm:px-16">
          <div className="pearl absolute -right-10 -top-10 h-40 w-40 opacity-40" aria-hidden />
          <h2 className="font-display text-4xl font-semibold">Ayo mancing bareng!</h2>
          <p className="mx-auto mt-4 max-w-xl text-sky-100">{profile.about}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {profile.whatsapp && (
              <a href={`https://wa.me/${profile.whatsapp}`} className="rounded-full bg-white px-6 py-3 font-medium text-slate-900 hover:bg-cyan-50">
                💬 Hubungi via WhatsApp
              </a>
            )}
            {profile.instagram && (
              <a href={`https://instagram.com/${profile.instagram}`} className="rounded-full px-6 py-3 font-medium ring-1 ring-white/50 hover:bg-white/10">
                📷 @{profile.instagram}
              </a>
            )}
            <Link href="/ikan" className="rounded-full px-6 py-3 font-medium ring-1 ring-white/50 hover:bg-white/10">
              🐠 Kenali ikan lautnya
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
