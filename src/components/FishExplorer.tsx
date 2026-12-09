"use client";

import { useMemo, useState } from "react";
import { fish, fishCategories, type FishCategory } from "@/data/fish";

export default function FishExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FishCategory | "Semua">("Semua");
  const [onlyProtected, setOnlyProtected] = useState(false);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    return fish.filter(
      (f) =>
        (category === "Semua" || f.category === category) &&
        (!onlyProtected || f.protected) &&
        (!q || f.name.toLowerCase().includes(q) || f.latin.toLowerCase().includes(q)),
    );
  }, [query, category, onlyProtected]);

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition ${
      active
        ? "bg-sky-600 text-white"
        : "bg-white text-slate-700 ring-1 ring-sky-100 hover:bg-sky-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-sky-950"
    }`;

  return (
    <div>
      <div className="mb-5 space-y-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama ikan atau nama latin…"
          className="w-full rounded-full border border-sky-100 bg-white px-4 py-2 text-sm outline-none focus:border-sky-500 dark:border-sky-950 dark:bg-slate-900"
        />
        <div className="flex flex-wrap items-center gap-2">
          {(["Semua", ...fishCategories] as const).map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={chip(category === c)}>
              {c}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <input
              type="checkbox"
              checked={onlyProtected}
              onChange={(e) => setOnlyProtected(e.target.checked)}
              className="accent-sky-600"
            />
            Hanya yang dilindungi
          </label>
        </div>
      </div>

      <p className="mb-3 text-sm text-slate-500">{results.length} ikan ditemukan</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((f) => (
          <article
            key={f.name}
            className="flex flex-col rounded-2xl border border-sky-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-sky-950 dark:bg-slate-900"
          >
            <div className="mb-3 flex items-start justify-between">
              <span className="text-4xl">{f.emoji}</span>
              {f.protected && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  🛡️ Dilindungi
                </span>
              )}
            </div>
            <h3 className="font-semibold">{f.name}</h3>
            <p className="text-xs italic text-slate-500">{f.latin}</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{f.fact}</p>
            <dl className="mt-auto space-y-1 pt-4 text-xs text-slate-500">
              <div>
                <dt className="inline font-medium">📏 Ukuran: </dt>
                <dd className="inline">{f.size}</dd>
              </div>
              <div>
                <dt className="inline font-medium">📍 Habitat: </dt>
                <dd className="inline">{f.habitat}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
