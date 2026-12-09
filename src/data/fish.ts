export type FishCategory = "Target Mancing" | "Terumbu Karang" | "Raksasa Laut";

export type Fish = {
  name: string;
  latin: string;
  emoji: string;
  category: FishCategory;
  size: string;
  habitat: string;
  fact: string;
  protected?: boolean;
};

export const fishCategories: FishCategory[] = ["Target Mancing", "Terumbu Karang", "Raksasa Laut"];

export const fish: Fish[] = [
  {
    name: "Giant Trevally (GT)",
    latin: "Caranx ignobilis",
    emoji: "🐟",
    category: "Target Mancing",
    size: "Bisa lebih dari 1,5 m",
    habitat: "Tubir karang & perairan dangkal",
    fact: "Idola para pemancing popping karena tarikannya sangat kuat. GT dewasa adalah pemburu yang sering menyergap mangsa di tepi karang.",
  },
  {
    name: "Kerapu Macan",
    latin: "Epinephelus fuscoguttatus",
    emoji: "🐡",
    category: "Target Mancing",
    size: "Hingga sekitar 1 m",
    habitat: "Celah dan gua terumbu karang",
    fact: "Banyak jenis kerapu lahir sebagai betina lalu berubah menjadi jantan setelah dewasa. Ia berburu dengan diam menunggu di balik karang.",
  },
  {
    name: "Kakap Merah",
    latin: "Lutjanus spp.",
    emoji: "🐟",
    category: "Target Mancing",
    size: "Umumnya 40–80 cm",
    habitat: "Dasar laut berbatu & karang",
    fact: "Target favorit mancing dasar. Lebih aktif menjelang sore dan malam hari.",
  },
  {
    name: "Tenggiri",
    latin: "Scomberomorus commerson",
    emoji: "🐟",
    category: "Target Mancing",
    size: "Bisa lebih dari 2 m",
    habitat: "Perairan terbuka dekat pantai",
    fact: "Perenang cepat yang biasa dipancing dengan teknik trolling. Dagingnya terkenal sebagai bahan pempek.",
  },
  {
    name: "Tongkol",
    latin: "Euthynnus affinis",
    emoji: "🐟",
    category: "Target Mancing",
    size: "Umumnya 40–60 cm",
    habitat: "Laut lepas, bergerombol",
    fact: "Hidup dalam gerombolan besar. Kerumunan burung laut di atas air sering jadi tanda ada tongkol yang sedang makan.",
  },
  {
    name: "Ikan Layur",
    latin: "Trichiurus lepturus",
    emoji: "🎀",
    category: "Target Mancing",
    size: "Sekitar 1 m",
    habitat: "Perairan pantai berlumpur",
    fact: "Badannya pipih panjang seperti pita perak dan giginya tajam. Paling aktif di malam hari.",
  },
  {
    name: "Barakuda",
    latin: "Sphyraena barracuda",
    emoji: "🦈",
    category: "Target Mancing",
    size: "Hingga sekitar 1,7 m",
    habitat: "Terumbu karang & laut lepas",
    fact: "Mudah tertarik pada benda berkilau. Karena itu, penyelam disarankan tidak memakai perhiasan mengilap di dekatnya.",
  },
  {
    name: "Ikan Badut",
    latin: "Amphiprion ocellaris",
    emoji: "🐠",
    category: "Terumbu Karang",
    size: "Sekitar 8–11 cm",
    habitat: "Di dalam anemon laut",
    fact: "Hidup bersimbiosis dengan anemon. Semua lahir jantan; jika betina di kelompoknya mati, jantan terbesar berubah menjadi betina.",
  },
  {
    name: "Ikan Kakatua",
    latin: "Famili Scaridae",
    emoji: "🦜",
    category: "Terumbu Karang",
    size: "Umumnya 30–70 cm",
    habitat: "Terumbu karang",
    fact: "Mengerik alga dari karang dengan paruhnya. Sisa karang yang tergiling keluar sebagai pasir putih halus di pantai tropis.",
  },
  {
    name: "Kuda Laut",
    latin: "Hippocampus spp.",
    emoji: "🌀",
    category: "Terumbu Karang",
    size: "Umumnya 2–30 cm",
    habitat: "Padang lamun & karang",
    fact: "Yang 'hamil' justru si jantan: betina menitipkan telur ke kantong jantan sampai menetas. Perdagangannya diawasi ketat secara internasional.",
    protected: true,
  },
  {
    name: "Ikan Napoleon",
    latin: "Cheilinus undulatus",
    emoji: "🐟",
    category: "Raksasa Laut",
    size: "Bisa hampir 2 m",
    habitat: "Lereng terumbu karang",
    fact: "Punya benjolan khas di dahi. Statusnya terancam punah dan di Indonesia penangkapannya dibatasi oleh undang-undang.",
    protected: true,
  },
  {
    name: "Hiu Paus",
    latin: "Rhincodon typus",
    emoji: "🐋",
    category: "Raksasa Laut",
    size: "Umumnya 12 m, bisa lebih",
    habitat: "Laut tropis; di Indonesia antara lain Teluk Cenderawasih & Gorontalo",
    fact: "Ikan terbesar di dunia, tapi makanannya plankton dan ikan kecil yang disaring. Dilindungi penuh di Indonesia.",
    protected: true,
  },
  {
    name: "Pari Manta",
    latin: "Mobula birostris",
    emoji: "🪽",
    category: "Raksasa Laut",
    size: "Lebar sayap hingga ~7 m",
    habitat: "Laut lepas; terkenal di Raja Ampat & Komodo",
    fact: "Punya otak terbesar dibanding ukuran tubuh di antara semua ikan. Indonesia melindungi manta secara penuh.",
    protected: true,
  },
];
