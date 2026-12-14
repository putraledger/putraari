# Portofolio Putra Ari Satria

**Live:** https://putraari.vercel.app

Situs portofolio statis yang dibangun dengan Next.js 16 (App Router), TypeScript,
dan Tailwind CSS v4. Semua konten berada di folder `content/`, sehingga menambah
project atau memperbarui data tidak perlu menyentuh komponen.

Hero memakai **spesimen sistem**: tiga lapisan data → logika → antarmuka yang
bisa dipilih, dengan pulse sinyal dari [anime.js](https://animejs.com). Sisanya
memakai [Motion](https://motion.dev) untuk transisi project, tab, dan indikator
navigasi. Filter di `/projects/` memakai View Transitions API dengan fallback
biasa bila browser tidak mendukung. Semua animasi mengikuti
`prefers-reduced-motion`; rotasi project berhenti saat kursor atau fokus berada
di atasnya, dan bisa dijeda lewat tombol di panel.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
```

Build produksi (static export ke folder `out/`):

```bash
npm run build
npm run preview    # menyajikan folder out/ di http://localhost:4173
```

## Struktur

```
app/
  page.tsx                     beranda
  projects/page.tsx            indeks project + filter
  projects/[slug]/page.tsx     studi kasus per project
  cv/page.tsx                  CV versi web (siap dicetak)
  layout.tsx                   font, metadata, nav, tema
  globals.css                  token warna, tipografi, animasi
components/                    komponen UI
content/
  site.ts                      identitas, kontak, statistik
  projects.ts                  data seluruh project
  skills.ts                    kelompok keahlian
  principles.ts                cara kerja
  timeline.ts                  jejak project
  cv.ts                        pendidikan, pengalaman, sertifikasi
public/
  images/projects/<slug>/      screenshot
  og/<slug>.png                gambar Open Graph
scripts/
  prepare-assets.mjs           crop + konversi screenshot ke WebP
  import-shots.mjs             impor screenshot project lokal ke public/
  make-og.mjs                  membuat gambar OG
  make-favicon.mjs             membuat favicon.ico dari icon.svg
  preview.mjs                  screenshot QA semua halaman
  qa.mjs                       screenshot per-section untuk QA
  check.mjs                    cek rute, tema, filter, menu seluler
_source/screenshots/           file PNG asli (tidak ikut deploy)
```

## Mengimpor screenshot project

Screenshot diambil dari aplikasi yang berjalan lokal di
`C:\Users\Kazael Shirogane\portofolio-projects`, lalu disalin ke
`_preview/projects`. Setelah itu daftarkan pemetaannya di
`scripts/import-shots.mjs` dan jalankan:

```bash
npm run shots
```

Script menghasilkan WebP 1600px dan 800px di
`public/images/projects/<slug>/`. Jika project punya mode terang dan gelap,
sertakan keduanya agar gambar berganti mengikuti tema situs.

Untuk screenshot lama yang masih memuat chrome browser, pakai
`scripts/prepare-assets.mjs` (memotong area browser dan taskbar).

## Menambah atau mengubah project

Edit `content/projects.ts`. Satu entri minimal:

```ts
{
  slug: "nama-project",              // dipakai di URL /projects/nama-project/
  title: "Nama Project",
  subtitle: "Satu kalimat ringkas.",
  year: "2026",
  categories: ["Web App"],           // dipakai untuk filter
  status: ["repo"],                  // live | repo | lokal | arsip
  role: "Peran kamu",
  summary: "Ringkasan untuk kartu (1, 2 baris).",
  problem: "Masalah yang diselesaikan.",
  approach: ["Langkah 1", "Langkah 2"],
  features: ["Fitur 1", "Fitur 2"],
  stack: [{ label: "Backend", items: ["Flask", "SQLAlchemy"] }],
  outcome: ["Hasil 1", "Hasil 2"],
  links: { repo: "https://...", live: "https://..." },
  media: [],                         // kosong = cover tipografi otomatis
  featured: true,
}
```

Spesimen di hero membaca tiga kelompok `stack`: **data** (`Basis data`/`Data`),
**logika** (`Backend`/`Algoritma`/`Integrasi`/`Logika`), dan **antarmuka**
(`Frontend`/`Antarmuka`/`Visual`). Pertahankan label tersebut agar lapisan
spesimen terisi saat project muncul di hero.

Status yang ditampilkan di kartu:

| Status   | Arti                                      |
| -------- | ----------------------------------------- |
| `live`   | Dapat diakses publik                      |
| `repo`   | Kode tersedia di repositori publik        |
| `lokal`  | Berjalan lokal, tidak dipublikasikan      |
| `arsip`  | Pernah berjalan, sekarang tidak aktif     |

Jangan memasang tautan yang tidak benar-benar bisa dibuka.

## Menambah screenshot

1. Simpan PNG asli ke `_source/screenshots/`.
2. Daftarkan crop-nya di `scripts/prepare-assets.mjs`, lalu jalankan:

```bash
npm run assets
```

Script memotong chrome browser/taskbar, lalu menghasilkan WebP 1600px dan 800px
di `public/images/projects/<slug>/`.

Konvensi nama: `01-dashboard.webp`, `02-form.webp`, `03-hasil.webp`.

Jika project punya versi terang dan gelap, letakkan keduanya dan isi `variants`
agar gambar berganti mengikuti tema situs:

```ts
media: [
  {
    src: "/images/projects/slug/01-dashboard.webp",
    alt: "Deskripsi gambar",
    caption: "Keterangan yang tampil di bawah gambar.",
    variants: {
      light: "/images/projects/slug/01-dashboard-light.webp",
      dark: "/images/projects/slug/01-dashboard-dark.webp",
    },
  },
];
```

`media[0]` dipakai sebagai cover kartu dan gambar utama halaman studi kasus.

## Mengisi CV

- `content/site.ts`, nama, email, lokasi, tautan sosial.
- `content/cv.ts`, `education`, `experience`, `certifications`. Bagian yang
  array-nya kosong otomatis disembunyikan.
- Tombol **Unduh PDF** memakai dialog cetak browser (Save as PDF), jadi tidak
  perlu file PDF terpisah.

## Deploy gratis

Build menghasilkan situs statis murni; tidak butuh server.

**Vercel**

1. Import repositori di vercel.com, atau `npx vercel` lalu login.
2. Framework: Next.js (terdeteksi otomatis). Output: `out`.
3. Set environment variable `NEXT_PUBLIC_SITE_URL` ke domain final.

**Netlify**

1. `npm run build`, lalu drag folder `out` ke app.netlify.com/drop.
2. Atau hubungkan repo dengan build command `npm run build` dan publish `out`.

**GitHub Pages**

1. Build dengan `NEXT_PUBLIC_SITE_URL=https://<user>.github.io/<repo>`.
2. Unggah isi `out/` ke branch `gh-pages`.

Setelah domain final diketahui, perbarui `NEXT_PUBLIC_SITE_URL` agar canonical,
`sitemap.xml`, dan gambar OG memakai URL yang benar.

## Status project

| Project | Status | Bukti |
| --- | --- | --- |
| UNPERBA Event | lokal (XAMPP + MariaDB), repo publik | 5 screenshot |
| SIMATU | live di Vercel | 1 screenshot |
| SmartShift Algo SA | repo publik | 4 screenshot |
| Sistem Antrian Mabar VIP | repo publik | 4 screenshot |
| SOBAT | lokal (PHP) | 1 screenshot |
| Kazaelverse | live di YouTube | 1 screenshot |

Delapan project lain masuk arsip di `/projects/` tanpa studi kasus.
Beberapa repositori membutuhkan PostgreSQL sehingga belum dijalankan ulang.

## Yang masih perlu dilengkapi

- [x] Nama lengkap, email, dan telepon di `content/site.ts`
- [x] Pendidikan dan pengalaman di `content/cv.ts`
- [ ] Sertifikasi (kosongkan bagian ini kalau belum ada)
- [x] Screenshot untuk SIMATU, SOBAT, dan Kazaelverse
- [ ] Domain final
- [ ] Repositori portofolio di GitHub (deploy Vercel sudah aktif)

