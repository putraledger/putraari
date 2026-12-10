import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

/**
 * Membuat gambar Open Graph 1200x630 untuk beranda dan tiap project.
 * Jalankan: node scripts/make-og.mjs
 *
 * Catatan: daftar di bawah disalin dari content/projects.ts karena script
 * berjalan di luar bundler Next (tanpa loader TypeScript).
 */
const projectCards = [
  {
    slug: "unperba-event",
    title: "UNPERBA Event",
    subtitle:
      "Portal kegiatan kampus: pendaftaran, presensi, dan e-sertifikat.",
    categories: "Web App / Full-stack / Basis Data",
    tint: "#1f6b4a",
    footer: "project lokal",
  },
  {
    slug: "simatu",
    title: "SIMATU",
    subtitle:
      "Sistem manajemen tugas akademik dengan notifikasi Telegram.",
    categories: "Web App / Full-stack",
    tint: "#5b7cfa",
    footer: "live di produksi",
  },
  {
    slug: "smartshift",
    title: "SmartShift Algo SA",
    subtitle:
      "Penjadwalan shift bulanan otomatis dengan Simulated Annealing.",
    categories: "Algoritma / Web App",
    tint: "#8b6cff",
    footer: "repositori publik",
  },
  {
    slug: "antrian-mabar",
    title: "Sistem Antrian Mabar VIP",
    subtitle:
      "Antrian streaming yang adil: Fast Track, FIFO, dan empat slot per sesi.",
    categories: "Web App / Backend",
    tint: "#23c6a5",
    footer: "repositori publik",
  },
  {
    slug: "sobat",
    title: "SOBAT",
    subtitle: "Katalog sewa perlengkapan camping dan pendakian.",
    categories: "Web App",
    tint: "#2f8f83",
    footer: "project lokal",
  },
  {
    slug: "kazaelverse",
    title: "Kazaelverse",
    subtitle:
      "Channel edukasi sains dan sejarah — dari naskah sampai thumbnail.",
    categories: "Konten",
    tint: "#ff4d9d",
    footer: "live di YouTube",
  },
];

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "og");

const mono = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function template({ eyebrow, title, subtitle, footer, tint }) {
  return `<!doctype html>
<html><head><meta charset="utf-8"/>
<style>
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;background:#08080c;overflow:hidden}
  .og{
    position:relative;width:1200px;height:630px;
    background:
      radial-gradient(90% 120% at 12% 0%, ${tint}2e, transparent 62%),
      radial-gradient(70% 90% at 100% 100%, #ff4d9d14, transparent 60%),
      #08080c;
    color:#eceef5;
    font-family:"Segoe UI Variable Display","Segoe UI",system-ui,sans-serif;
    padding:64px;
    display:flex;flex-direction:column;justify-content:space-between;
  }
  .top{display:flex;align-items:center;justify-content:space-between}
  .brand{display:flex;align-items:center;gap:16px}
  .mark{
    width:52px;height:52px;border:1px solid rgba(255,255,255,.28);
    display:grid;place-items:center;font-size:20px;font-weight:600;
    background:rgba(255,255,255,.03);
  }
  .name{font-size:17px;font-weight:600;letter-spacing:-.01em}
  .role{font:500 11px/1.6 "Consolas",monospace;letter-spacing:.18em;text-transform:uppercase;color:#9496a8;margin-top:4px}
  .eyebrow{font:500 11px/1 "Consolas",monospace;letter-spacing:.2em;text-transform:uppercase;color:#9496a8}
  .mid{max-width:900px}
  h1{font-size:64px;line-height:1.02;letter-spacing:-.045em;font-weight:600;margin-top:18px}
  p{margin-top:18px;font-size:20px;line-height:1.5;color:#9496a8;max-width:760px}
  .bottom{display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(255,255,255,.12);padding-top:20px}
  .foot{font:500 12px/1 "Consolas",monospace;letter-spacing:.16em;text-transform:uppercase;color:#9496a8}
  .dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#f0c463;margin-right:10px;vertical-align:1px}
  .bar{position:absolute;left:0;right:0;bottom:0;height:5px;background:linear-gradient(90deg,#8b6cff,#ff4d9d 55%,transparent)}
</style></head>
<body>
  <div class="og">
    <div class="top">
      <div class="brand">
        <div class="mark">PA</div>
        <div><div class="name">Putra Ari</div><div class="role">Full-stack Developer</div></div>
      </div>
      <div class="eyebrow">${mono(eyebrow)}</div>
    </div>
    <div class="mid">
      <h1>${mono(title)}</h1>
      <p>${mono(subtitle)}</p>
    </div>
    <div class="bottom">
      <div class="foot"><span class="dot"></span>${mono(footer)}</div>
      <div class="foot">Portofolio / 2026</div>
    </div>
    <div class="bar"></div>
  </div>
</body></html>`;
}

async function run() {
  await fs.mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });

  const cards = [
    {
      file: "default.png",
      eyebrow: "Portofolio",
      title: "Putra Ari · Full-stack Developer",
      subtitle:
        "Membangun sistem web yang selesai: akademik, antrian streaming, penjadwalan shift, dan produksi konten.",
      footer: "putraari.vercel.app",
      tint: "#8b6cff",
    },
    ...projectCards.map((project) => ({
      file: `${project.slug}.png`,
      eyebrow: project.categories,
      title: project.title,
      subtitle: project.subtitle,
      footer: project.footer,
      tint: project.tint,
    })),
  ];

  for (const card of cards) {
    await page.setContent(template(card), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    await page.screenshot({ path: path.join(outDir, card.file) });
    console.log("og:", card.file);
  }

  await browser.close();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
