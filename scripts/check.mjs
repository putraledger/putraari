import { chromium } from "playwright";

/**
 * Pemeriksaan cepat hasil static export.
 * Jalankan: node scripts/check.mjs http://localhost:4173
 */
const base = process.argv[2] ?? "http://localhost:4173";
const routes = [
  "/",
  "/projects/",
  "/projects/unperba-event/",
  "/projects/simatu/",
  "/projects/smartshift/",
  "/projects/antrian-mabar/",
  "/projects/sobat/",
  "/projects/kazaelverse/",
  "/cv/",
  "/sitemap.xml",
  "/robots.txt",
  "/og/default.png",
];

const problems = [];

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

page.on("response", (response) => {
  if (response.status() >= 400) {
    problems.push(`${response.status()} ${response.url()}`);
  }
});
page.on("pageerror", (error) => problems.push(`JS error: ${error.message}`));

for (const route of routes) {
  const response = await page.goto(`${base}${route}`, {
    waitUntil: "networkidle",
  });
  console.log(`${response?.status()} ${route}`);
  if (!response || response.status() >= 400) {
    problems.push(`route gagal: ${route}`);
  }
}

// Tema
await page.goto(base, { waitUntil: "networkidle" });
const before = await page.evaluate(() => document.documentElement.dataset.theme);
await page.getByRole("button", { name: /Ganti tema/ }).click();
await page.waitForTimeout(700);
const after = await page.evaluate(() => document.documentElement.dataset.theme);
console.log(`tema: ${before} -> ${after}`);
if (before === after) problems.push("toggle tema tidak mengubah tema");

// Filter
await page.goto(`${base}/projects/`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /^Algoritma/ }).click();
await page.waitForTimeout(300);
const cards = await page.locator("article").count();
console.log(`filter Algoritma: ${cards} kartu`);
if (cards !== 1) problems.push(`filter Algoritma menghasilkan ${cards} kartu`);

// Menu seluler
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
const mpage = await mobile.newPage();
await mpage.goto(base, { waitUntil: "networkidle" });
await mpage.getByRole("button", { name: "Buka menu" }).click();
await mpage.waitForTimeout(400);
const menuVisible = await mpage
  .locator("#menu-mobile")
  .evaluate((el) => getComputedStyle(el).visibility === "visible");
console.log("menu seluler:", menuVisible ? "terbuka" : "gagal");
if (!menuVisible) problems.push("menu seluler tidak terbuka");
await mpage.getByRole("link", { name: /Tentang/ }).click();
await mpage.waitForTimeout(500);

await browser.close();

if (problems.length) {
  console.error("\nMasalah ditemukan:");
  for (const problem of problems) console.error("-", problem);
  process.exit(1);
}

console.log("\nSemua pemeriksaan lolos.");
