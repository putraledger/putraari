import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const sourceDir = path.join(root, "_source", "screenshots");
const outDir = path.join(root, "public", "images", "projects");

/**
 * Tangkapan layar asli berukuran 1920x1080 dan masih memuat chrome browser
 * (0-108px) serta taskbar Windows di bagian bawah.
 */
const jobs = [
  {
    file: "SISTEM MANAGEMENT TUGAS.png",
    slug: "simatu",
    name: "01-dashboard",
    crop: { left: 0, top: 109, width: 1900, height: 967 },
  },
  {
    file: "sobat gunung.png",
    slug: "sobat",
    name: "01-katalog",
    crop: { left: 0, top: 109, width: 1900, height: 941 },
  },
  {
    file: "youtube.png",
    slug: "kazaelverse",
    name: "01-channel",
    crop: { left: 0, top: 109, width: 1900, height: 931 },
  },
];

async function ensureSource() {
  await fs.mkdir(path.join(root, "_source"), { recursive: true });
  await fs.mkdir(sourceDir, { recursive: true });

  const entries = await fs.readdir(root);
  for (const entry of entries) {
    if (!entry.toLowerCase().endsWith(".png")) continue;
    const from = path.join(root, entry);
    const to = path.join(sourceDir, entry);
    await fs.rename(from, to);
    console.log(`dipindahkan: ${entry} -> _source/screenshots/`);
  }
}

async function run() {
  await ensureSource();

  for (const job of jobs) {
    const input = path.join(sourceDir, job.file);
    const targetDir = path.join(outDir, job.slug);
    await fs.mkdir(targetDir, { recursive: true });

    const base = sharp(input).extract(job.crop);
    const meta = await base.metadata();

    await sharp(input)
      .extract(job.crop)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(targetDir, `${job.name}.webp`));

    await sharp(input)
      .extract(job.crop)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(targetDir, `${job.name}-800.webp`));

    console.log(`${job.slug}/${job.name}.webp  (${meta.width}x${meta.height})`);
  }

  const files = await fs.readdir(outDir, { recursive: true });
  console.log("\nTotal file:", files.length);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
