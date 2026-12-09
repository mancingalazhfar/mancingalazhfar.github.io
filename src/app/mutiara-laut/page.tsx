import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PhotoGallery from "@/components/PhotoGallery";
import { Section } from "@/components/Section";
import { crew, crewEmojis, dusun, facts, funFacts, king, wikiUrl } from "@/data/mutiaraLaut";
import { getPhotos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Mutiara Laut",
  description: "Desa Mutiara Laut, Tomilito, Gorontalo Utara: kerajaan kecil King Iman dan sobat-sobatnya di pinggir Laut Sulawesi.",
};

export default function MutiaraLautPage() {
  const photos = getPhotos("mutiara-laut");

  return (
    <>
      <PageHeader
        emoji="🦪"
        title="Mutiara Laut: Kerajaan Kecil di Pinggir Laut Sulawesi"
        subtitle="Desa di Kecamatan Tomilito, Gorontalo Utara. Namanya saja sudah bikin iri desa lain!"
        gradient="from-cyan-500 via-blue-800 to-slate-950"
      />

      {/* Angka-angka */}
      <section className="relative z-10 mx-auto -mt-10 max-w-5xl px-4">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/5 ring-1 ring-slate-200 lg:grid-cols-4 dark:bg-slate-900 dark:ring-slate-800">
          {facts.map((f) => (
            <div key={f.label} className="border-slate-100 p-5 odd:border-r lg:border-r lg:last:border-r-0 dark:border-slate-800">
              <dt className="text-xs text-slate-500">{f.label}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-sky-900 dark:text-sky-100">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Sang King & para Te */}
      <Section title="👑 Sang King dan para sobat">
        <div className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400">
          <p>
            Di sinilah bertakhta <strong className="text-slate-900 dark:text-white">{king.name}</strong>, {king.title}. Tapi sang King
            tidak memerintah sendirian. Ada sembilan sobat setia yang selalu siap di sampingnya, entah buat mancing, dorong perahu,
            atau sekadar nemenin ngopi di pinggir pantai. Sepuluh orang, satu laut, dan cerita yang tidak habis-habis! 🐟
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_2fr]">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-300 via-amber-500 to-orange-700 p-8 text-white shadow-lg">
            <div className="pearl absolute -right-8 -top-8 h-32 w-32 opacity-50" aria-hidden />
            <p className="text-6xl">{king.emoji}</p>
            <p className="mt-4 font-display text-3xl font-semibold">{king.name}</p>
            <p className="mt-1 text-amber-50">{king.title}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {crew.map((name, i) => (
              <li
                key={name}
                className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-900 dark:ring-slate-800"
              >
                <span className="text-3xl">{crewEmojis[i % crewEmojis.length]}</span>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">{name}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Galeri */}
      <Section title="📷 Galeri foto terbaru">
        <PhotoGallery photos={photos} />
      </Section>

      {/* Wilayah */}
      <Section title="🗺️ Wilayah kekuasaan sang King">
        <p className="mb-6 leading-relaxed text-slate-600 dark:text-slate-400">
          Kerajaan ini dibagi jadi tiga dusun. Belum cukup? Masih ada tiga pulau di lepas Laut Sulawesi, salah satunya
          <strong className="text-slate-900 dark:text-white"> Pulau Huha</strong>.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {dusun.map((d, i) => (
            <div key={d.name} className="rounded-3xl p-6 ring-1 ring-slate-200 dark:ring-slate-800">
              <span className="font-display text-4xl font-semibold text-sky-200 dark:text-sky-900">0{i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">Dusun {d.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{d.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Fakta unik */}
      <Section title="🤓 Fakta unik yang jarang orang tahu">
        <div className="grid gap-4 sm:grid-cols-2">
          {funFacts.map((f) => (
            <div key={f.title} className="rounded-3xl bg-cyan-50 p-6 dark:bg-cyan-950/40">
              <span className="text-3xl">{f.emoji}</span>
              <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Penutup */}
      <section className="mx-auto max-w-5xl px-4 pb-24 pt-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-600 to-blue-900 px-8 py-14 text-center text-white sm:px-16">
          <div className="pearl absolute -right-10 -top-10 h-40 w-40 opacity-40" aria-hidden />
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Mampir ke Mutiara Laut! 🌅</h2>
          <p className="mx-auto mt-4 max-w-xl text-sky-100">
            Kalau lagi di Gorontalo Utara, singgahlah ke Mutiara Laut. Salam dulu ke {king.name}, lalu siap-siap diajak cerita
            panjang sama para Te.
          </p>
          <p className="mt-6 text-sm text-sky-200">#MutiaraLaut #KingIman #GorontaloUtara #Tomilito #PulauHuha</p>
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">
          Sumber fakta desa:{" "}
          <a href={wikiUrl} className="underline hover:text-cyan-600" target="_blank" rel="noopener noreferrer">
            Wikipedia: Mutiara Laut, Tomilito, Gorontalo Utara
          </a>
        </p>
      </section>
    </>
  );
}
