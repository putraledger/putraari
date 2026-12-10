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
      { name: "SQLAlchemy" },
      { name: "REST API" },
      { name: "Autentikasi & otorisasi" },
    ],
  },
  {
    title: "Frontend",
    note: "Antarmuka yang mengikuti alur kerja pengguna.",
    items: [
      { name: "React", core: true },
      { name: "JavaScript", core: true },
      { name: "Vite" },
      { name: "HTML/CSS" },
      { name: "Recharts" },
      { name: "jsPDF" },
    ],
  },
  {
    title: "Data & Algoritma",
    note: "Bagian yang paling sering menentukan hasil.",
    items: [
      { name: "SQL", core: true },
      { name: "Desain skema relasional", core: true },
      { name: "Priority queue" },
      { name: "Simulated Annealing" },
      { name: "Pengujian unit" },
    ],
  },
  {
    title: "Tools",
    note: "Perangkat sehari-hari.",
    items: [
      { name: "Git & GitHub", core: true },
      { name: "Vercel" },
      { name: "CLI / Linux" },
      { name: "Telegram Bot API" },
      { name: "PHP & MySQL" },
      { name: "Playwright" },
    ],
  },
];
