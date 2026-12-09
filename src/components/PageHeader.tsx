import Waves from "./Waves";

export default function PageHeader({
  emoji,
  title,
  subtitle,
  gradient = "from-sky-500 to-blue-800",
}: {
  emoji: string;
  title: string;
  subtitle: string;
  gradient?: string;
}) {
  return (
    <section className={`relative overflow-hidden bg-gradient-to-b ${gradient} text-white`}>
      <div className="mx-auto max-w-5xl px-4 pb-24 pt-12 sm:pb-32 sm:pt-16">
        <p className="text-5xl">{emoji}</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sky-100">{subtitle}</p>
      </div>
      <Waves />
    </section>
  );
}
