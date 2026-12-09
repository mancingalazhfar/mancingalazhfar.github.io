"use client";

import { useEffect, useState } from "react";

// Checklist yang tersimpan di browser (localStorage), jadi tetap tercentang saat dibuka lagi.
export default function Checklist({ id, items }: { id: string; items: string[] }) {
  const key = `checklist:${id}`;
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      /* localStorage tidak tersedia, abaikan */
    }
  }, [key]);

  function update(next: string[]) {
    setChecked(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* abaikan */
    }
  }

  const toggle = (item: string) =>
    update(checked.includes(item) ? checked.filter((i) => i !== item) : [...checked, item]);

  const done = items.filter((i) => checked.includes(i)).length;
  const pct = Math.round((done / items.length) * 100);

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 dark:border-sky-950 dark:bg-slate-900">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium">
          {done}/{items.length} siap {pct === 100 && "— gas berangkat! 🚤"}
        </span>
        <button onClick={() => update([])} className="text-sky-600 hover:underline">
          Reset
        </button>
      </div>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-sky-100 dark:bg-sky-950">
        <div className="h-full bg-sky-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item}>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-sky-50 dark:hover:bg-sky-950">
              <input
                type="checkbox"
                checked={checked.includes(item)}
                onChange={() => toggle(item)}
                className="h-4 w-4 accent-sky-600"
              />
              <span className={checked.includes(item) ? "text-slate-400 line-through" : ""}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
