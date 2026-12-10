export type SkillGroup = {
  title: string;
  note: string;
  items: { name: string; core?: boolean }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    note: "Tempat sebagian besar pekerjaan saya.",
    items: [
      { name: "Python", core: true },
      { name: "Flask", core: true },
      { name: "FastAPI", core: true },
      { name: "Node.js / Next.js", core: true },
      { name: "Prisma" },
      { name: "REST API" },
      { name: "Autentikasi & otorisasi" },
    ],
  },
  {
    title: "Frontend",
    note: "Antarmuka yang mengikuti alur kerja pengguna.",
    items: [
      { name: "React", core: true },
      { name: "Next.js", core: true },
      { name: "TypeScript" },
      { name: "JavaScript", core: true },
      { name: "Tailwind CSS" },
      { name: "HTML/CSS" },
    ],
  },
  {
    title: "Data & Algoritma",
    note: "Bagian yang paling sering menentukan hasil.",
    items: [
      { name: "PostgreSQL", core: true },
      { name: "MySQL / MariaDB", core: true },
      { name: "SQLite" },
      { name: "Desain skema relasional", core: true },
      { name: "Simulated Annealing" },
      { name: "Priority queue" },
    ],
  },
  {
    title: "Tools & Konten",
    note: "Perangkat sehari-hari, termasuk produksi konten.",
    items: [
      { name: "Git & GitHub", core: true },
      { name: "Vercel" },
      { name: "Telegram Bot API" },
      { name: "PHP & C++" },
      { name: "Penulisan naskah" },
      { name: "Penyuntingan video" },
    ],
  },
];
