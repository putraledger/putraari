import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

/**
 * Pratinjau lokal untuk QA visual.
 * Jalankan dev server lebih dulu: npm run dev
 *   node scripts/preview.mjs [baseUrl]
 */
const base = process.argv[2] ?? "http://localhost:3000";
const outDir = path.resolve(import.meta.dirname, "..", "_preview");

const routes = [
  { name: "home", url: "/" },
  { name: "projects", url: "/projects/" },
  { name: "detail-simatu", url: "/projects/simatu/" },
  { name: "detail-smartshift", url: "/projects/smartshift/" },
  { name: "cv", url: "/cv/" },
];

async function stabilize(page) {
  await page.addStyleTag({
    content:
      "[data-reveal]{opacity:1 !important;transform:none !important;transition:none !important}*{animation-duration:0s !important;transition-duration:0s !important}",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
}

async function run() {
  await fs.mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({
    channel: process.env.PW_CHANNEL ?? "chrome",
  });

  for (const theme of ["dark", "light"]) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    await context.addInitScript((value) => {
      try {
        window.localStorage.setItem("theme", value);
      } catch {
        /* abaikan */
      }
    }, theme);
    const page = await context.newPage();

    for (const route of routes) {
      await page.goto(`${base}${route.url}`, { waitUntil: "networkidle" });
      await stabilize(page);
      await page.screenshot({
        path: path.join(outDir, `${route.name}-${theme}.png`),
        fullPage: true,
      });
      console.log(`captured ${route.name} (${theme})`);
    }

    await context.close();
  }

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mobilePage = await mobile.newPage();
  await mobilePage.goto(base, { waitUntil: "networkidle" });
  await stabilize(mobilePage);
  await mobilePage.screenshot({
    path: path.join(outDir, "home-mobile.png"),
    fullPage: true,
  });
  await mobile.close();

  await browser.close();
  console.log(`\nHasil di ${outDir}`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
