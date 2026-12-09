import type { Metadata } from "next";
import FishExplorer from "@/components/FishExplorer";
import PageHeader from "@/components/PageHeader";
import { Section } from "@/components/Section";

export const metadata: Metadata = { title: "Ikan" };

export default function IkanPage() {
  return (
    <>
      <PageHeader
        emoji="🐠"
        title="Ensiklopedia Mini Ikan"
        subtitle="Dari ikan target mancing sampai raksasa laut yang wajib kita lindungi."
        gradient="from-cyan-500 to-teal-800"
      />
      <Section title="Jelajahi ikan">
        <FishExplorer />
      </Section>
    </>
  );
}
