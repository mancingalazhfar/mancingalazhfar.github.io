import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h2 className="mb-4 text-2xl font-bold text-sky-900 dark:text-sky-100">{title}</h2>
      {children}
    </section>
  );
}

export function Card({ title, emoji, children }: { title: string; emoji?: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm dark:border-sky-950 dark:bg-slate-900">
      <h3 className="mb-2 font-semibold">
        {emoji && <span className="mr-2">{emoji}</span>}
        {title}
      </h3>
      <div className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{children}</div>
    </div>
  );
}

export function Steps({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {items.map((s, i) => (
        <li
          key={s.title}
          className="flex gap-3 rounded-2xl border border-sky-100 bg-white p-4 dark:border-sky-950 dark:bg-slate-900"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
            {i + 1}
          </span>
          <div>
            <p className="font-semibold">{s.title}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">{s.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Callout({ children, tone = "amber" }: { children: ReactNode; tone?: "amber" | "red" }) {
  const styles =
    tone === "red"
      ? "border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-100"
      : "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100";
  return <div className={`rounded-2xl border p-4 text-sm leading-relaxed ${styles}`}>{children}</div>;
}
