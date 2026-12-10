/**
 * Data CV. Dipakai halaman /cv dan PDF yang diunduh.
 * Perbarui di sini kalau ada perubahan.
 */

export type Education = {
  period: string;
  title: string;
  institution: string;
  detail?: string;
};

export type Experience = {
  period: string;
  title: string;
  org: string;
  points: string[];
};

export const profile =
  "Mahasiswa Informatika semester 5 dengan IPK 3.79/4.00 (semester 1–4). Berpengalaman membangun aplikasi web dari skema database hingga antarmuka — termasuk sistem akademik yang berjalan di produksi — serta memproduksi konten edukasi secara mandiri. Mencari kesempatan magang untuk berkembang di tim engineering atau produk.";

export const education: Education[] = [
  {
    period: "2024 — sekarang",
    title: "S1 Informatika, Konsentrasi Multimedia",
    institution: "Universitas Perwira Purbalingga",
    detail: "Semester 5 · IPK 3.79/4.00 (semester 1–4)",
  },
  {
    period: "Lulus 2023",
    title: "SMK Negeri 1 Kaligondang",
    institution: "Purbalingga",
  },
];

export const experience: Experience[] = [
  {
    period: "2026 — sekarang",
    title: "Kreator Konten",
    org: "Kazaelverse · YouTube",
    points: [
      "Mengelola channel edukasi sains dengan 20 video dan 52 subscriber.",
      "Menangani seluruh alur produksi: riset topik, penulisan naskah, narasi, penyuntingan, dan desain thumbnail.",
      "Menyusun materi tentang kosmos dan skala realitas, neurosains dan persepsi, serta mekanisme sains di balik fenomena sehari-hari.",
    ],
  },
  {
    period: "Aktif",
    title: "Anggota",
    org: "UNPERBA ESPORT · Organisasi kampus",
    points: [
      "Terlibat dalam organisasi esports kampus dan kegiatan komunitas mahasiswa.",
    ],
  },
];

export const certifications: { year: string; name: string }[] = [];

export const languages = [
  { name: "Indonesia", level: "Aktif" },
  { name: "Inggris", level: "Membaca dokumentasi teknis" },
];

export const cvSkills: { label: string; items: string[] }[] = [
  {
    label: "Bahasa pemrograman",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "C++", "PHP"],
  },
  {
    label: "Backend & data",
    items: [
      "Flask",
      "FastAPI",
      "Next.js API",
      "Prisma",
      "PostgreSQL",
      "MySQL/MariaDB",
      "SQLite",
      "NextAuth",
      "bcrypt/JWT",
    ],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "Recharts"],
  },
  {
    label: "Algoritma",
    items: ["Simulated Annealing", "Priority queue", "Struktur data"],
  },
  {
    label: "Multimedia",
    items: [
      "Penulisan naskah",
      "Narasi",
      "Penyuntingan video",
      "Animasi 2D",
      "Desain thumbnail",
    ],
  },
  {
    label: "Tools",
    items: [
      "Git & GitHub",
      "Vercel",
      "XAMPP",
      "AI-assisted development (Antigravity, DeepSeek)",
    ],
  },
];

export const interests = [
  "Rekayasa backend",
  "Algoritma optimasi",
  "Desain antarmuka",
  "Produksi konten edukasi",
];
