/**
 * Data identitas situs.
 * Semua yang bertanda TODO diisi setelah CV final diterima.
 */
export const site = {
  name: "Putra", // TODO: nama lengkap / nama tampil
  initials: "P",
  role: "Full-stack Developer",
  roleSecondary: "Content Creator",
  location: "Indonesia", // TODO: kota
  available: "Terbuka untuk magang, freelance, dan kolaborasi",
  headline: "Saya membangun perangkat lunak yang selesai — bukan sekadar demo.",
  intro:
    "Full-stack developer yang bekerja dari skema data sampai antarmuka. Enam karya terakhir: portal event kampus dengan basis data ternormalisasi, sistem akademik yang berjalan di produksi, penjadwal shift berbasis algoritma optimasi, mesin antrian streaming, platform sewa alat outdoor, dan channel edukasi yang saya kelola sendiri.",
  email: "", // TODO: isi email — tombol otomatis muncul
  links: {
    github: "https://github.com/putraledger",
    youtube: "https://www.youtube.com/@kazaelverse",
  },
  stackLine: [
    "Python",
    "Flask",
    "FastAPI",
    "React",
    "SQLAlchemy",
    "Telegram Bot API",
  ],
  stats: [
    { value: 6, suffix: "", label: "karya terdokumentasi" },
    { value: 11, suffix: "", label: "repositori publik" },
    { value: 1, suffix: "", label: "aplikasi live" },
    { value: 20, suffix: "+", label: "video diproduksi" },
  ],
} as const;

export const nav = [
  { label: "Karya", href: "/#karya" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Keahlian", href: "/#keahlian" },
  { label: "Jejak", href: "/#jejak" },
  { label: "Kontak", href: "/#kontak" },
];
