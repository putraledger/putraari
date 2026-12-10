import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/**
 * Mengimpor tangkapan layar dari _preview/projects ke public/images/projects.
 * Jalankan: node scripts/import-shots.mjs
 */
const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "_preview", "projects");
const out = path.join(root, "public", "images", "projects");

const jobs = [
  // UNPERBA Event
  {
    slug: "unperba-event",
    name: "01-beranda",
    light: "unperba-landing.png",
    dark: "unperba-landing-gelap.png",
  },
  {
    slug: "unperba-event",
    name: "02-detail-event",
    light: "unperba-detail.png",
    dark: "unperba-detail-gelap.png",
  },
  { slug: "unperba-event", name: "03-dashboard-peserta", file: "unperba-peserta.png" },
  { slug: "unperba-event", name: "04-tiket", file: "unperba-tiket.png" },
  { slug: "unperba-event", name: "05-admin", file: "unperba-admin.png" },

  // SmartShift
  { slug: "smartshift", name: "01-dashboard", file: "smartshift-admin.png" },
  { slug: "smartshift", name: "02-data-karyawan", file: "smartshift-karyawan.png" },
  { slug: "smartshift", name: "03-persetujuan-cuti", file: "smartshift-cuti.png" },
  {
    slug: "smartshift",
    name: "04-dashboard-karyawan",
    file: "smartshift-karyawan-dashboard.png",
  },

  // Sistem Antrian Mabar
  {
    slug: "antrian-mabar",
    name: "01-dashboard",
    light: "mabar-dashboard-terang.png",
    dark: "mabar-dashboard-gelap.png",
  },
  { slug: "antrian-mabar", name: "02-form-order", file: "mabar-order.png" },
  { slug: "antrian-mabar", name: "03-pembayaran", file: "mabar-payment.png" },
  { slug: "antrian-mabar", name: "04-tracking", file: "mabar-tracking.png" },
];

async function convert(file, target, suffix = "") {
  const input = path.join(src, file);
  const meta = await sharp(input).metadata();

  await sharp(input)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(target, `${suffix}.webp`));

  await sharp(input)
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(target, `${suffix}-800.webp`));

  return {
    width: Math.min(1600, meta.width ?? 1600),
    height: Math.round(
      (meta.height ?? 900) *
        (Math.min(1600, meta.width ?? 1600) / (meta.width ?? 1600)),
    ),
  };
}

async function run() {
  for (const job of jobs) {
    const target = path.join(out, job.slug);
    await fs.mkdir(target, { recursive: true });

    if (job.file) {
      const size = await convert(job.file, target, job.name);
      console.log(`${job.slug}/${job.name}  ${size.width}x${size.height}`);
    }

    if (job.light) {
      const size = await convert(job.light, target, job.name);
      console.log(`${job.slug}/${job.name} (terang) ${size.width}x${size.height}`);
    }
    if (job.dark) {
      await convert(job.dark, target, `${job.name}-gelap`);
      console.log(`${job.slug}/${job.name} (gelap)`);
    }
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
