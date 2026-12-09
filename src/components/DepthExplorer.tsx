"use client";

import { useState } from "react";

const zones = [
  {
    max: 200,
    name: "Zona Epipelagik (Sinar Matahari)",
    color: "#38bdf8",
    text: "Cahaya matahari masih masuk sehingga fitoplankton bisa berfotosintesis. Di sinilah tinggal sebagian besar ikan yang biasa kita pancing, juga terumbu karang.",
    life: "🐠 🐢 🐬 🪸",
  },
  {
    max: 1000,
    name: "Zona Mesopelagik (Senja)",
    color: "#0369a1",
    text: "Cahaya makin redup dan tidak cukup untuk fotosintesis. Banyak hewan di sini naik ke permukaan saat malam untuk mencari makan.",
    life: "🦑 🐟",
  },
  {
    max: 4000,
    name: "Zona Batipelagik (Tengah Malam)",
    color: "#1e3a8a",
    text: "Gelap total. Satu-satunya cahaya berasal dari hewan yang bisa berpendar sendiri (bioluminesensi). Paus sperma bisa menyelam sampai ke sini.",
    life: "🐋 ✨",
  },
  {
    max: 6000,
    name: "Zona Abisopelagik (Jurang)",
    color: "#172554",
    text: "Suhu mendekati beku dan tekanan air sangat besar. Hewan di sini bergerak lambat untuk menghemat energi.",
    life: "🦐 🐙",
  },
  {
    max: 11000,
    name: "Zona Hadal (Palung)",
    color: "#020617",
    text: "Bagian terdalam laut, hanya ada di palung. Titik terdalam di bumi ada di Palung Mariana, hampir 11 km di bawah permukaan.",
    life: "🦠",
  },
];

export default function DepthExplorer() {
  const [depth, setDepth] = useState(50);
  const zone = zones.find((z) => depth <= z.max) ?? zones[zones.length - 1];
  const pressure = Math.round(1 + depth / 10); // ±1 atm setiap 10 m air laut

  return (
    <div
      className="overflow-hidden rounded-2xl p-6 text-white transition-colors duration-500"
      style={{ backgroundColor: zone.color }}
    >
      <label htmlFor="depth" className="text-sm text-sky-100">
        Geser untuk menyelam ⬇️
      </label>
      <input
        id="depth"
        type="range"
        min={0}
        max={11000}
        step={10}
        value={depth}
        onChange={(e) => setDepth(Number(e.target.value))}
        className="mt-2 w-full accent-white"
      />
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-4xl font-bold tabular-nums">{depth.toLocaleString("id-ID")} m</p>
        <p className="text-sm text-sky-100">Tekanan ±{pressure.toLocaleString("id-ID")} atm</p>
      </div>
      <h3 className="mt-4 text-lg font-semibold">{zone.name}</h3>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-sky-50">{zone.text}</p>
      <p className="mt-3 text-2xl">{zone.life}</p>
    </div>
  );
}
