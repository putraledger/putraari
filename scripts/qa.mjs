import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const outDir = path.resolve(import.meta.dirname, "..", "_preview", "sections");

const targets = [
  { name: "hero", selector: "main > section" },
  { name: "tentang", selector: "#tentang" },
  { name: "karya", selector: "#karya" },
  { name: "keahlian", selector: "#keahlian" },
  { name: "jejak", selector: "#jejak" },
  { name: "kontak", selector: "#kontak" },
];

async function stabilize(page) {
  await page.addStyleTag({
    content:
      "[data-reveal]{opacity:1 !important;transform:none !important;transition:none !important}*{animation-duration:0s !important;transition-duration:0s !important}[data-theme] .spotlight{display:none !important}",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
}

async function run() {
  await fs.mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  for (const theme of ["dark", "light"]) {
    await context.addInitScript((value) => {
      try {
        window.localStorage.setItem("theme", value);
      } catch {}
    }, theme);

    await page.goto(base, { waitUntil: "networkidle" });
    await stabilize(page);

    for (const target of targets) {
      const el = page.locator(target.selector).first();
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      await el.screenshot({
        path: path.join(outDir, `${target.name}-${theme}.png`),
      });
    }

    await page.goto(`${base}/projects/`, { waitUntil: "networkidle" });
    await stabilize(page);
    await page.screenshot({
      path: path.join(outDir, `projects-top-${theme}.png`),
    });

    await page.goto(`${base}/projects/smartshift/`, { waitUntil: "networkidle" });
    await stabilize(page);
    await page.screenshot({
      path: path.join(outDir, `detail-top-${theme}.png`),
    });

    await page.goto(`${base}/cv/`, { waitUntil: "networkidle" });
    await stabilize(page);
    await page.screenshot({
      path: path.join(outDir, `cv-top-${theme}.png`),
    });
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
    path: path.join(outDir, "mobile-hero.png"),
  });
  await mobilePage.locator("#karya").screenshot({
    path: path.join(outDir, "mobile-karya.png"),
  });
  await mobilePage.locator("#kontak").screenshot({
    path: path.join(outDir, "mobile-kontak.png"),
  });
  await mobilePage.getByRole("button", { name: "Buka menu" }).click();
  await mobilePage.waitForTimeout(400);
  await mobilePage.screenshot({ path: path.join(outDir, "mobile-menu.png") });
  await mobile.close();

  await browser.close();
  console.log("selesai:", outDir);
}
run().catch((error) => {
  console.error(error);
  process.exit(1);
});
