import type { Metadata } from "next";
import Checklist from "@/components/Checklist";
import PageHeader from "@/components/PageHeader";
import { Callout, Card, Section } from "@/components/Section";

export const metadata: Metadata = { title: "Mancing" };

const techniques = [
  { emoji: "🪝", title: "Mancing Dasar (Bottom Fishing)", text: "Umpan diturunkan sampai dasar dengan pemberat. Cocok untuk kakap, kerapu, dan ikan dasar lainnya." },
  { emoji: "🎯", title: "Casting", text: "Melempar umpan tiruan (lure) sejauh mungkin lalu menariknya kembali agar terlihat seperti ikan kecil yang berenang." },
  { emoji: "🪀", title: "Jigging", text: "Umpan logam (jig) dihentak naik-turun di kolom air. Efektif dari perahu di perairan dalam." },
  { emoji: "💥", title: "Popping", text: "Lure besar dihentak di permukaan sampai menimbulkan cipratan. Teknik andalan untuk memancing GT." },
  { emoji: "🚤", title: "Trolling", text: "Umpan ditarik di belakang perahu yang berjalan pelan. Biasa dipakai untuk tenggiri dan tuna." },
  { emoji: "🌙", title: "Mancing Malam", text: "Banyak ikan seperti layur dan kakap lebih aktif di malam hari. Lampu bisa membantu mengumpulkan ikan kecil." },
];

const gear = [
  "Joran & reel",
  "Senar utama + leader",
  "Kail, pemberat & kili-kili",
  "Umpan / lure",
  "Tang & gunting senar",
  "Kotak tackle",
  "Coolbox + es",
  "Topi & kacamata polarized",
  "Tabir surya",
  "Air minum & bekal",
  "Pelampung / life jacket",
  "Kotak P3K",
  "Cek cuaca & pasang surut",
  "Cek aturan lokasi mancing",
];

const tips = [
  { title: "Perhatikan pasang surut", text: "Ikan biasanya paling aktif saat air mulai bergerak, menjelang pasang atau surut." },
  { title: "Pagi & sore", text: "Waktu fajar dan senja sering jadi momen ikan paling lahap makan." },
  { title: "Cari struktur", text: "Karang, batu, tiang dermaga, dan rumpon adalah tempat ikan berlindung dan berburu." },
  { title: "Setel drag dengan benar", text: "Drag terlalu kencang bikin senar putus, terlalu kendor bikin ikan lepas ke karang." },
];

export default function MancingPage() {
  return (
    <>
      <PageHeader
        emoji="🎣"
        title="Mancing"
        subtitle="Kesabaran, strategi, dan sensasi tarikan ikan. Ini catatan saya soal memancing di laut."
        gradient="from-sky-500 to-indigo-800"
      />

      <Section title="Teknik memancing">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techniques.map((t) => (
            <Card key={t.title} emoji={t.emoji} title={t.title}>
              {t.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Checklist sebelum berangkat">
        <p className="mb-4 text-slate-600 dark:text-slate-400">
          Centang yang sudah siap. Daftar ini tersimpan di browser-mu.
        </p>
        <Checklist id="mancing" items={gear} />
      </Section>

      <Section title="Tips biar strike">
        <div className="grid gap-4 sm:grid-cols-2">
          {tips.map((t) => (
            <Card key={t.title} title={t.title}>
              {t.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Etika pemancing">
        <Callout>
          <ul className="list-inside list-disc space-y-1">
            <li>Lepaskan ikan yang masih kecil supaya sempat berkembang biak (<i>catch &amp; release</i>).</li>
            <li>Jangan memancing satwa dilindungi seperti hiu paus, pari manta, atau penyu.</li>
            <li>Bawa pulang senar dan kail bekas, karena bisa menjerat penyu dan burung laut.</li>
            <li>Hormati kawasan konservasi dan aturan nelayan setempat.</li>
          </ul>
        </Callout>
      </Section>
    </>
  );
}
