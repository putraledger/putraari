export type StatusKind = "live" | "repo" | "lokal" | "arsip";

export type Media = {
  /** Path gambar utama (fallback). */
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  /** Opsional: versi terang/gelap agar cocok dengan tema situs. */
  variants?: {
    light?: string;
    dark?: string;
  };
};

export type ProjectLink = {
  repo?: string;
  live?: string;
  extra?: { label: string; href: string }[];
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year?: string;
  categories: string[];
  status: StatusKind[];
  role: string;
  /** Satu kalimat untuk kartu. */
  summary: string;
  problem: string;
  approach: string[];
  features: string[];
  stack: { label: string; items: string[] }[];
  outcome: string[];
  note?: string;
  links?: ProjectLink;
  media: Media[];
  featured?: boolean;
  /** Warna aksen tipografi untuk cover tanpa gambar. */
  tint?: string;
};

export const statusLabel: Record<StatusKind, string> = {
  live: "Live",
  repo: "Repo publik",
  lokal: "Lokal",
  arsip: "Arsip",
};
