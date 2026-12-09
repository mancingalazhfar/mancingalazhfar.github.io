import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Callout, Card, Section, Steps } from "@/components/Section";

export const metadata: Metadata = { title: "Berenang" };

const strokes = [
  { emoji: "🏊", title: "Gaya Bebas", text: "Gaya tercepat. Lengan bergantian mengayuh, kaki menendang naik-turun, napas ke samping." },
  { emoji: "🐸", title: "Gaya Dada", text: "Gerakan seperti katak. Paling santai dan mudah dipakai untuk melihat sekeliling di laut." },
  { emoji: "🙃", title: "Gaya Punggung", text: "Berenang telentang, jadi wajah selalu di atas air. Napas jadi lebih mudah." },
  { emoji: "🦋", title: "Gaya Kupu-kupu", text: "Kedua lengan mengayuh bersamaan dengan tendangan lumba-lumba. Paling menguras tenaga." },
];

const ripSteps = [
  { title: "Tetap tenang", desc: "Arus balik menarikmu menjauh dari pantai, bukan ke bawah. Panik justru menguras tenaga." },
  { title: "Jangan melawan arus", desc: "Berenang lurus ke pantai melawan arus akan membuatmu cepat lelah." },
  { title: "Berenang sejajar pantai", desc: "Arus balik biasanya sempit. Berenanglah menyamping sampai keluar dari arus." },
  { title: "Mengapung & beri tanda", desc: "Jika lelah, mengapunglah dan lambaikan tangan untuk meminta bantuan." },
];

export default function BerenangPage() {
  return (
    <>
      <PageHeader
        emoji="🏊"
        title="Berenang"
        subtitle="Cara paling dekat untuk menyatu dengan laut, asal tahu cara melakukannya dengan aman."
        gradient="from-sky-400 to-cyan-800"
      />

      <Section title="Empat gaya renang">
        <div className="grid gap-4 sm:grid-cols-2">
          {strokes.map((s) => (
            <Card key={s.title} emoji={s.emoji} title={s.title}>
              {s.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Terseret arus balik (rip current)?">
        <p className="mb-4 text-slate-600 dark:text-slate-400">
          Arus balik terlihat seperti jalur air yang lebih tenang dan gelap di antara ombak yang pecah. Kalau terseret:
        </p>
        <Steps items={ripSteps} />
      </Section>

      <Section title="Aman berenang di laut">
        <Callout tone="red">
          <ul className="list-inside list-disc space-y-1">
            <li>Jangan berenang sendirian. Ajak teman atau pilih pantai yang dijaga petugas.</li>
            <li>Perhatikan bendera dan papan peringatan di pantai.</li>
            <li>Hindari berenang saat ombak besar, cuaca buruk, atau setelah makan terlalu kenyang.</li>
            <li>Waspadai ubur-ubur, bulu babi, dan karang tajam. Pakai alas kaki air jika perlu.</li>
            <li>Kenali batas kemampuanmu. Laut jauh lebih melelahkan daripada kolam renang.</li>
          </ul>
        </Callout>
      </Section>
    </>
  );
}
