import type { Metadata } from "next";
import DepthExplorer from "@/components/DepthExplorer";
import PageHeader from "@/components/PageHeader";
import { Callout, Card, Section } from "@/components/Section";

export const metadata: Metadata = { title: "Laut" };

const facts = [
  { emoji: "🌍", title: "Menutupi ±71% bumi", text: "Sebagian besar permukaan planet kita adalah laut, dan sebagian besar dasarnya belum pernah dipetakan secara detail." },
  { emoji: "🫁", title: "Sumber oksigen", text: "Fitoplankton di laut menghasilkan sebagian besar oksigen di bumi, kira-kira separuhnya." },
  { emoji: "🏝️", title: "Negara kepulauan", text: "Indonesia punya lebih dari 17.000 pulau dan salah satu garis pantai terpanjang di dunia." },
  { emoji: "🪸", title: "Segitiga Terumbu Karang", text: "Indonesia berada di jantung Coral Triangle, wilayah dengan keanekaragaman karang dan ikan karang tertinggi di dunia." },
  { emoji: "🐠", title: "Raja Ampat", text: "Perairan Raja Ampat di Papua Barat Daya terkenal sebagai salah satu tempat dengan jenis ikan karang terbanyak di dunia." },
  { emoji: "🌡️", title: "Pengatur iklim", text: "Laut menyerap panas dan karbon dioksida dalam jumlah sangat besar sehingga ikut menstabilkan iklim bumi." },
];

const care = [
  "Bawa pulang sampahmu, terutama plastik dan senar pancing bekas.",
  "Jangan menginjak atau memegang karang saat berenang atau snorkeling.",
  "Pakai tabir surya yang ramah terumbu karang.",
  "Jangan membeli suvenir dari karang, penyu, atau satwa laut dilindungi.",
  "Lepaskan kembali ikan yang terlalu kecil atau sedang bertelur.",
];

export default function LautPage() {
  return (
    <>
      <PageHeader
        emoji="🌊"
        title="Laut"
        subtitle="Rumah bagi jutaan makhluk hidup, sumber oksigen, dan tempat bermain favorit saya."
      />

      <Section title="Fakta menarik">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f) => (
            <Card key={f.title} emoji={f.emoji} title={f.title}>
              {f.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Menyelam ke kedalaman">
        <p className="mb-4 text-slate-600 dark:text-slate-400">
          Laut dibagi menjadi beberapa zona berdasarkan kedalaman dan cahaya. Coba geser slider di bawah.
        </p>
        <DepthExplorer />
      </Section>

      <Section title="Cara sederhana menjaga laut">
        <Callout>
          <ul className="list-inside list-disc space-y-1">
            {care.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Callout>
      </Section>
    </>
  );
}
