import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

/**
 * Membuat PDF CV dari halaman /cv versi cetak.
 * Jalankan setelah build & serve: node scripts/make-cv-pdf.mjs http://localhost:4173
 */
const base = process.argv[2] ?? "http://localhost:4173";
const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "cv");
const downloads = "C:/Users/Kazael Shirogane/Downloads";

await fs.mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 1600 } });

await page.goto(`${base}/cv/`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: "print" });
await page.waitForTimeout(500);

const target = path.join(outDir, "putra-ari-satria-cv.pdf");
await page.pdf({
  path: target,
  format: "A4",
  printBackground: false,
  preferCSSPageSize: true,
});

await browser.close();

await fs.copyFile(target, path.join(downloads, "CV_Putra_Ari_Satria_rapi.pdf"));

const stats = await fs.stat(target);
console.log(`PDF dibuat: ${target} (${(stats.size / 1024).toFixed(0)} KB)`);
console.log(`Disalin ke: ${downloads}\\CV_Putra_Ari_Satria_rapi.pdf`);
