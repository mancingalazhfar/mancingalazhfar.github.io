import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Callout, Card, Section, Steps } from "@/components/Section";

export const metadata: Metadata = { title: "Memanah" };

const steps = [
  { title: "Stance (kuda-kuda)", desc: "Berdiri menyamping ke arah target, kaki selebar bahu, berat badan seimbang." },
  { title: "Nocking", desc: "Pasang ekor anak panah (nock) ke tali busur di titik yang sama setiap kali." },
  { title: "Grip", desc: "Pegang busur dengan rileks, tekanan di pangkal ibu jari, jangan digenggam erat." },
  { title: "Draw (menarik)", desc: "Tarik tali dengan otot punggung, bukan hanya lengan. Siku setinggi anak panah." },
  { title: "Anchor", desc: "Kunci tangan penarik di titik tetap di wajah, misalnya sudut bibir atau bawah dagu." },
  { title: "Aim (membidik)", desc: "Fokus ke titik tengah target. Napas ditahan sebentar dengan tenang." },
  { title: "Release (melepas)", desc: "Rilekskan jari sehingga tali lepas dengan mulus, jangan disentak." },
  { title: "Follow-through", desc: "Tahan posisi sampai anak panah menancap. Ini kunci konsistensi." },
];

const bows = [
  { emoji: "🏹", title: "Recurve", text: "Ujung busur melengkung ke depan. Dipakai di Olimpiade dan cocok untuk pemula yang ingin serius." },
  { emoji: "⚙️", title: "Compound", text: "Memakai sistem katrol (cam) sehingga lebih ringan ditahan saat ditarik penuh. Sangat akurat." },
  { emoji: "🪵", title: "Barebow / Longbow", text: "Tanpa alat bidik. Mengandalkan insting dan latihan. Terasa paling klasik." },
  { emoji: "🧘", title: "Jemparingan", text: "Panahan tradisional Mataram (Yogyakarta). Dilakukan sambil duduk bersila dengan target berbentuk silinder yang disebut wong-wongan." },
  { emoji: "🐎", title: "Horsebow", text: "Busur pendek yang dulu dipakai pemanah berkuda. Kini populer untuk panahan tradisional dan berkuda." },
];

export default function MemanahPage() {
  return (
    <>
      <PageHeader
        emoji="🏹"
        title="Memanah"
        subtitle="Melatih fokus, kesabaran, dan ketenangan, mirip seperti menunggu umpan disambar ikan."
        gradient="from-teal-500 to-emerald-800"
      />

      <Section title="8 langkah dasar memanah">
        <Steps items={steps} />
      </Section>

      <Section title="Jenis busur">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bows.map((b) => (
            <Card key={b.title} emoji={b.emoji} title={b.title}>
              {b.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Aturan keselamatan">
        <Callout tone="red">
          <ul className="list-inside list-disc space-y-1">
            <li>Arahkan anak panah hanya ke target, bahkan saat busur tidak ditarik.</li>
            <li>Jangan pernah menarik dan melepas busur tanpa anak panah (<i>dry fire</i>), karena busur bisa rusak.</li>
            <li>Ambil anak panah hanya setelah semua pemanah selesai menembak.</li>
            <li>Pastikan area di belakang target aman dan kosong.</li>
            <li>Pakai pelindung lengan (arm guard) dan pelindung jari (finger tab).</li>
          </ul>
        </Callout>
      </Section>
    </>
  );
}
