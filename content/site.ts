/**
 * Data identitas situs.
 */
export const site = {
  name: "Putra Ari Satria",
  brand: "Putra Ari",
  displayName: "Putra Ari",
  initials: "PA",
  role: "Full-stack Developer",
  roleSecondary: "Content Creator",
  headlineRole: "Mahasiswa Informatika · Full-stack Developer",
  location: "Purbalingga, Jawa Tengah",
  email: "putraledger@gmail.com",
  phone: "085975219206",
  available: "Terbuka untuk magang dan kolaborasi",
  headline: "Saya membangun perangkat lunak yang selesai, bukan sekadar demo.",
  intro:
    "Mahasiswa Informatika semester 5 dengan IPK 3.79. Membangun aplikasi web dari skema database sampai antarmuka, termasuk sistem akademik yang berjalan di produksi, dan mengelola channel edukasi sains sendiri.",
  links: {
    github: "https://github.com/putraledger",
    youtube: "https://www.youtube.com/@kazaelverse",
  },
  stackLine: [
    "Python",
    "Flask",
    "FastAPI",
    "React",
    "Next.js",
    "PostgreSQL",
    "Telegram Bot API",
  ],
  stats: [
    { value: 6, suffix: "", label: "studi kasus" },
    { value: 13, suffix: "", label: "repositori publik" },
    { value: 20, suffix: "+", label: "video diproduksi" },
    { value: 3.79, suffix: "", label: "IPK semester 1, 4" },
  ],
} as const;

export const nav = [
  { label: "Karya", href: "/#karya" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Keahlian", href: "/#keahlian" },
  { label: "Jejak", href: "/#jejak" },
  { label: "Kontak", href: "/#kontak" },
];
