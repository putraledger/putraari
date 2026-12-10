/**
 * Bagian CV yang belum tersedia dibiarkan sebagai array kosong.
 * Komponen CV otomatis menyembunyikan bagian yang kosong.
 *
 * TODO setelah CV diterima:
 * - isi education, experience, certifications
 * - lengkapi site.name, site.email, site.location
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

export const education: Education[] = [];

export const experience: Experience[] = [];

export const certifications: { year: string; name: string }[] = [];

export const interests = [
  "Rekayasa backend",
  "Algoritma optimasi",
  "Desain antarmuka",
  "Produksi konten edukasi",
];
