// Data destinasi Gorontalo Utara untuk halaman utama.
// 📷 Foto sendiri: simpan di folder public/foto/ lalu isi field image, mis. "/foto/saronde.jpg"

export type Island = {
  name: string;
  tag: string;
  desc: string;
  highlights: string[];
  gradient: string;
  image?: string;
};

export const islands: Island[] = [
  {
    name: "Pulau Saronde",
    tag: "Ikon wisata bahari",
    desc: "Pasir putih yang lembut dan air laut sebening kaca membuat Saronde sering dijuluki “Maldives-nya Gorontalo”. Tempat terbaik untuk snorkeling, menyelam, dan menikmati senja.",
    highlights: ["Snorkeling", "Diving", "Pasir putih"],
    gradient: "from-cyan-300 via-sky-500 to-blue-700",
  },
  {
    name: "Pulau Mohinggito",
    tag: "Tetangga Saronde",
    desc: "Pulau kecil yang hanya beberapa menit dari Saronde. Biasa jadi persinggahan dalam perjalanan keliling pulau (island hopping).",
    highlights: ["Island hopping", "Foto"],
    gradient: "from-teal-300 via-teal-500 to-cyan-800",
  },
  {
    name: "Pulau Bogisa",
    tag: "Tetangga Saronde",
    desc: "Bersama Mohinggito, Bogisa melengkapi rute keliling pulau dari Saronde dengan pantai yang tenang dan suasana yang masih sepi.",
    highlights: ["Island hopping", "Berenang"],
    gradient: "from-emerald-300 via-teal-500 to-sky-800",
  },
  {
    name: "Pulau Lampu",
    tag: "Gugusan Desa Ponelo",
    desc: "Bagian dari gugusan pulau Desa Ponelo yang menarik wisatawan dengan hamparan pasir putihnya.",
    highlights: ["Pasir putih", "Mancing"],
    gradient: "from-sky-300 via-blue-500 to-indigo-800",
  },
  {
    name: "Pulau Diyonumo",
    tag: "Teluk Kwandang",
    desc: "Destinasi yang mulai populer dengan alam yang masih asri. Dapat dicapai sekitar 30 menit naik perahu dari Desa Deme II.",
    highlights: ["Alam asri", "Mancing"],
    gradient: "from-cyan-200 via-cyan-500 to-teal-800",
  },
  {
    name: "Pulau Raja (Motuo)",
    tag: "Cagar Alam",
    desc: "Bagian dari Kawasan Cagar Alam Popaya Mas Raja di Kecamatan Monano. Kunjungan wajib mendapat izin dari BKSDA Gorontalo.",
    highlights: ["Konservasi", "Perlu izin"],
    gradient: "from-blue-300 via-indigo-500 to-slate-900",
  },
];

export const stats = [
  { value: "6+", label: "Pulau untuk dijelajahi" },
  { value: "Laut Sulawesi", label: "Perairan di pesisir utara" },
  { value: "±30 menit", label: "Perahu dari Kwandang ke Ponelo" },
  { value: "Ponelo", label: "Satu-satunya kecamatan kepulauan" },
];

export const activities = [
  { emoji: "🎣", title: "Mancing", desc: "Dasar, casting, hingga popping di perairan karang sekitar gugusan pulau.", href: "/mancing" },
  { emoji: "🤿", title: "Snorkeling & Diving", desc: "Terumbu karang dan ikan karang warna-warni di perairan yang jernih.", href: "/ikan" },
  { emoji: "🏊", title: "Berenang", desc: "Pantai landai berpasir putih, cocok saat ombak tenang.", href: "/berenang" },
  { emoji: "🏹", title: "Memanah", desc: "Melatih fokus dan ketenangan, seperti menunggu umpan disambar.", href: "/memanah" },
];

export const route = [
  { title: "Tiba di Gorontalo", desc: "Mendarat di Bandar Udara Djalaluddin, Gorontalo." },
  { title: "Menuju Kwandang", desc: "Perjalanan darat ke Kwandang, ibu kota Gorontalo Utara, sekitar 50 menit." },
  { title: "Menyeberang ke Ponelo", desc: "Dari Pelabuhan Kwandang naik perahu sekitar 20–30 menit ke Ponelo Kepulauan." },
  { title: "Keliling pulau", desc: "Sewa perahu nelayan untuk ke Saronde, Mohinggito, Bogisa, dan spot mancing." },
];
