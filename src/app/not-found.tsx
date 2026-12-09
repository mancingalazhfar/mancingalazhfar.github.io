import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl">🐙</p>
      <h1 className="mt-4 text-2xl font-bold">Halaman ini tenggelam terlalu dalam</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Halaman yang kamu cari tidak ditemukan.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-sky-600 px-5 py-2.5 font-medium text-white hover:bg-sky-700">
        Kembali ke permukaan
      </Link>
    </div>
  );
}
