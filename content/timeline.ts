export type Milestone = {
  period: string;
  title: string;
  body: string;
  href?: string;
};

/**
 * Jejak pengerjaan berbasis project.
 * Ganti / tambah dengan pengalaman kerja & pendidikan setelah CV diterima.
 */
export const milestones: Milestone[] = [
  {
    period: "2026",
    title: "UNPERBA Event",
    body: "Merancang basis data 3NF dengan trigger dan stored procedure untuk portal event kampus: tiket, pembayaran, presensi, dan sertifikat.",
    href: "/projects/unperba-event",
  },
  {
    period: "PROYEK",
    title: "SmartShift Algo SA",
    body: "Membawa algoritma optimasi ke aplikasi web: Simulated Annealing dengan fungsi penalti untuk penjadwalan shift.",
    href: "/projects/smartshift",
  },
  {
    period: "PROYEK",
    title: "Sistem Antrian Mabar VIP",
    body: "Menyusun mesin antrian berprioritas dengan aturan yang eksplisit dan dapat diuji.",
    href: "/projects/antrian-mabar",
  },
  {
    period: "PROYEK",
    title: "SIMATU",
    body: "Membawa sistem akademik ke produksi dan menghubungkannya dengan bot Telegram.",
    href: "/projects/simatu",
  },
  {
    period: "2026",
    title: "Kazaelverse",
    body: "Merilis 20 video edukasi dengan produksi mandiri, dari riset sampai thumbnail.",
    href: "/projects/kazaelverse",
  },
];
