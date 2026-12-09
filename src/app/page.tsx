import Link from "next/link";
import Waves from "@/components/Waves";
import { hobbies, profile } from "@/data/profile";

const bubbles = [
  { left: "8%", size: 10, duration: 7, delay: 0 },
  { left: "22%", size: 16, duration: 9, delay: 2 },
  { left: "41%", size: 8, duration: 6, delay: 1 },
  { left: "63%", size: 14, duration: 10, delay: 3 },
  { left: "78%", size: 9, duration: 8, delay: 0.5 },
  { left: "90%", size: 12, duration: 11, delay: 4 },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-400 via-sky-600 to-blue-900 text-white">
        {bubbles.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              left: b.left,
              width: b.size,
              height: b.size,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
        <span className="swim top-[30%] text-3xl" style={{ animationDuration: "18s" }}>🐟</span>
        <span className="swim top-[55%] text-2xl" style={{ animationDuration: "26s", animationDelay: "5s" }}>🐠</span>

        <div className="relative mx-auto max-w-5xl px-4 pb-32 pt-20 sm:pb-40 sm:pt-28">
          <p className="text-sm uppercase tracking-widest text-sky-100">Selamat datang di</p>
          <h1 className="mt-2 text-4xl font-extrabold sm:text-6xl">{profile.siteTitle}</h1>
          <p className="mt-4 max-w-xl text-lg text-sky-50">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/ikan" className="rounded-full bg-white px-5 py-2.5 font-medium text-sky-800 hover:bg-sky-50">
              Jelajahi ikan 🐠
            </Link>
            <Link href="/mancing" className="rounded-full px-5 py-2.5 font-medium text-white ring-1 ring-white/60 hover:bg-white/10">
              Tips mancing 🎣
            </Link>
          </div>
        </div>
        <Waves />
      </section>

      {/* Tentang */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8 dark:border-sky-950 dark:bg-slate-900">
          <h2 className="text-2xl font-bold text-sky-900 dark:text-sky-100">Tentang saya</h2>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{profile.about}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-800 dark:bg-sky-950 dark:text-sky-200">
              📍 {profile.location}
            </span>
            {profile.instagram && (
              <a href={`https://instagram.com/${profile.instagram}`} className="rounded-full bg-sky-50 px-3 py-1 text-sky-800 hover:underline dark:bg-sky-950 dark:text-sky-200">
                📷 @{profile.instagram}
              </a>
            )}
            {profile.github && (
              <a href={`https://github.com/${profile.github}`} className="rounded-full bg-sky-50 px-3 py-1 text-sky-800 hover:underline dark:bg-sky-950 dark:text-sky-200">
                💻 {profile.github}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Hobi */}
      <section className="mx-auto max-w-5xl px-4 pb-6">
        <h2 className="mb-4 text-2xl font-bold text-sky-900 dark:text-sky-100">Yang saya suka</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((h) => (
            <Link
              key={h.href}
              href={h.href}
              className="group rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-md dark:border-sky-950 dark:bg-slate-900"
            >
              <span className="text-4xl transition group-hover:scale-110 inline-block">{h.emoji}</span>
              <h3 className="mt-3 text-lg font-semibold">{h.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{h.desc}</p>
              <span className="mt-3 inline-block text-sm font-medium text-sky-600">Lihat →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
