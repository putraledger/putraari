import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/** Membuat app/favicon.ico dari app/icon.svg (PNG 48x48 di dalam kontainer ICO). */

const root = path.resolve(import.meta.dirname, "..");
const svg = path.join(root, "app", "icon.svg");
const target = path.join(root, "app", "favicon.ico");

const png = await sharp(svg, { density: 384 })
  .resize(48, 48)
  .png()
  .toBuffer();

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // jumlah gambar

const entry = Buffer.alloc(16);
entry.writeUInt8(48, 0); // width
entry.writeUInt8(48, 1); // height
entry.writeUInt8(0, 2); // color count
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // planes
entry.writeUInt16LE(32, 6); // bit count
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(header.length + entry.length, 12);

await fs.writeFile(target, Buffer.concat([header, entry, png]));
console.log("favicon.ico dibuat:", target);
