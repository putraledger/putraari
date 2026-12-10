import type { Project } from "./types";

const IMG = "/images/projects";

export const projects: Project[] = [
  {
    slug: "unperba-event",
    title: "UNPERBA Event",
    subtitle:
      "Portal kegiatan kampus: pendaftaran, presensi, dan e-sertifikat dalam satu sistem.",
    year: "2026",
    categories: ["Web App", "Full-stack", "Basis Data"],
    status: ["lokal", "repo"],
    role: "Full-stack — skema database, API, antarmuka, alur verifikasi",
    summary:
      "Portal event kampus dengan registrasi tiket, verifikasi pembayaran manual, presensi, sanggahan kehadiran, dan distribusi e-sertifikat.",
    problem:
      "Pendaftaran seminar dan workshop kampus dikelola lewat spreadsheet dan grup chat: kuota tiket tidak real-time, bukti transfer diverifikasi manual satu per satu, kehadiran dicatat di kertas, dan sertifikat dikirim tanpa arsip yang jelas.",
    approach: [
      "Memodelkan 11 tabel ternormalisasi (3NF) dengan foreign key, unique constraint, dan check constraint untuk event, kategori tiket, registrasi, pembayaran, kehadiran, sanggahan, sertifikat, dan feedback.",
      "Memindahkan aturan bisnis ke database: 3 trigger menyinkronkan kehadiran dan sanggahan, sementara 5 stored procedure ber-transaction menangani pendaftaran, verifikasi pembayaran, tiket kedaluwarsa, dan klaim sertifikat.",
      "Membangun antarmuka Next.js dengan tiga peran — peserta, panitia, dan admin pusat — yang berbagi satu sumber data dan menampilkan sisa kuota tiket secara real-time.",
    ],
    features: [
      "Registrasi event dengan kategori tiket dan kuota real-time",
      "Validasi khusus mahasiswa UNPERBA dijalankan di stored procedure (rollback bila tidak memenuhi syarat)",
      "Verifikasi pembayaran manual transfer dan QRIS oleh panitia",
      "Presensi, pengajuan sanggahan kehadiran, dan persetujuan admin",
      "Distribusi e-sertifikat lewat tautan Google Drive, gabungan atau per tiket",
      "Laporan pendapatan dan ekspor CSV peserta yang memenuhi syarat sertifikat",
      "Mode terang dan gelap dengan latar lanskap kampus",
    ],
    stack: [
      {
        label: "Basis data",
        items: ["MariaDB 10.11", "11 tabel 3NF", "3 trigger", "5 stored procedure"],
      },
      { label: "Backend", items: ["Next.js Route Handlers", "mysql2", "JWT", "bcrypt"] },
      {
        label: "Frontend",
        items: ["Next.js 15", "React 19", "Tailwind CSS", "Framer Motion"],
      },
    ],
    outcome: [
      "Skema diuji lewat enam skenario penilaian DBMS (TC-DBMS-01 sampai TC-DBMS-06).",
      "Aturan kampus — seperti tiket khusus mahasiswa UNPERBA — ditegakkan di level database, bukan hanya di antarmuka.",
      "Panitia dapat memverifikasi pembayaran, menyelesaikan sanggahan, dan menerbitkan sertifikat dari satu dasbor.",
    ],
    note:
      "Berjalan lokal di XAMPP (MariaDB 10.11) dengan skema dan data demo. Kode tersedia di repositori publik.",
    links: {
      repo: "https://github.com/putraledger/UNPERBA-EVENT",
    },
    media: [
      {
        src: `${IMG}/unperba-event/01-beranda.webp`,
        alt: "Beranda UNPERBA Event dengan formulir masuk dan latar lanskap.",
        caption:
          "Beranda portal: satu pintu masuk untuk peserta, panitia, dan admin pusat.",
        width: 1440,
        height: 900,
        variants: {
          light: `${IMG}/unperba-event/01-beranda.webp`,
          dark: `${IMG}/unperba-event/01-beranda-gelap.webp`,
        },
      },
      {
        src: `${IMG}/unperba-event/02-detail-event.webp`,
        alt: "Halaman detail event dengan kategori tiket dan formulir pendaftaran.",
        caption:
          "Detail event: kategori tiket, sisa kuota real-time, dan formulir pendaftaran.",
        width: 1440,
        height: 900,
        variants: {
          light: `${IMG}/unperba-event/02-detail-event.webp`,
          dark: `${IMG}/unperba-event/02-detail-event-gelap.webp`,
        },
      },
      {
        src: `${IMG}/unperba-event/03-dashboard-peserta.webp`,
        alt: "Dashboard peserta menampilkan agenda kegiatan dan ringkasan tiket.",
        caption:
          "Dashboard peserta: agenda kampus, tiket, dan status sertifikat dalam satu tampilan.",
        width: 1440,
        height: 900,
      },
      {
        src: `${IMG}/unperba-event/04-tiket.webp`,
        alt: "Halaman tiket dengan status pembayaran dan alur presensi.",
        caption:
          "Tiket dan kegiatan: status pembayaran, presensi daring, serta klaim sertifikat.",
        width: 1440,
        height: 900,
      },
      {
        src: `${IMG}/unperba-event/05-admin.webp`,
        alt: "Panel admin pusat dengan antrean sanggahan kehadiran dan verifikasi pembayaran.",
        caption:
          "Panel admin: antrean sanggahan, verifikasi pembayaran, presensi, dan distribusi sertifikat.",
        width: 1440,
        height: 900,
      },
    ],
    featured: true,
    tint: "#1f6b4a",
  },
  {
    slug: "simatu",
    title: "SIMATU",
    subtitle: "Sistem manajemen tugas akademik dengan notifikasi Telegram.",
    year: "2026",
    categories: ["Web App", "Full-stack"],
    status: ["live"],
    role: "Full-stack — skema data, backend, antarmuka, integrasi bot",
    summary:
      "Dashboard multi-peran untuk mengumpulkan tugas, memantau nilai, dan mengirim pengingat lewat bot Telegram.",
    problem:
      "Pengumuman tugas berpindah-pindah antara grup chat, papan tulis, dan pesan pribadi. Mahasiswa melewatkan tenggat, dosen kesulitan memeriksa siapa yang sudah mengumpulkan, dan rekap nilai dikerjakan manual.",
    approach: [
      "Membangun aplikasi Next.js dengan Prisma dan PostgreSQL (Supabase) untuk mata kuliah, tugas, pengumpulan, dan nilai — satu sumber data untuk tiga peran.",
      "Autentikasi NextAuth dengan otorisasi berbasis peran: mahasiswa, dosen, dan admin hanya melihat data serta aksi yang relevan.",
      "Menghubungkan akun mahasiswa ke Chat ID Telegram melalui bot, sehingga pengingat tenggat dan perubahan status tugas dikirim otomatis, bukan bergantung pada grup chat.",
      "Menyediakan dashboard ringkas per peran: beban SKS, tugas aktif, rekap pengumpulan, serta halaman keamanan akun.",
    ],
    features: [
      "Autentikasi dan otorisasi berbasis peran (mahasiswa, dosen, admin)",
      "Manajemen mata kuliah, tugas, pengumpulan, dan penilaian",
      "Notifikasi tenggat dan pengumuman lewat bot Telegram",
      "Pelacakan status pengumpulan per mahasiswa",
      "Halaman keamanan akun untuk memperbarui kata sandi",
    ],
    stack: [
      {
        label: "Backend",
        items: ["Next.js Route Handlers", "Prisma", "NextAuth"],
      },
      { label: "Data", items: ["PostgreSQL", "Supabase"] },
      { label: "Integrasi", items: ["Telegram Bot API"] },
      {
        label: "Frontend",
        items: ["React 19", "Tailwind CSS", "shadcn/ui"],
      },
      { label: "Infrastruktur", items: ["Vercel"] },
    ],
    outcome: [
      "Berjalan sebagai aplikasi live dan dapat diakses publik.",
      "Alur pemberian tugas, pengumpulan, dan penilaian berada dalam satu sistem, tidak lagi tersebar di chat.",
    ],
    links: {
      live: "https://sistem-management-tugas-mhs.vercel.app",
    },
    media: [
      {
        src: `${IMG}/simatu/01-dashboard.webp`,
        alt: "Dashboard mahasiswa SIMATU menampilkan ringkasan mata kuliah, SKS, dan tugas aktif.",
        caption:
          "Dashboard mahasiswa: beban SKS, tugas aktif, dan pengingat untuk menghubungkan bot Telegram.",
        width: 1600,
        height: 814,
      },
    ],
    featured: true,
    tint: "#5b7cfa",
  },
  {
    slug: "smartshift",
    title: "SmartShift Algo SA",
    subtitle: "Penjadwalan shift bulanan otomatis dengan Simulated Annealing.",
    year: "2026",
    categories: ["Algoritma", "Web App"],
    status: ["repo"],
    role: "Full-stack — model data, algoritma optimasi, API, antarmuka admin",
    summary:
      "Menghasilkan jadwal shift yang mematuhi kapasitas, mencegah jadwal ganda, dan menghormati cuti — tanpa disusun manual.",
    problem:
      "Menyusun jadwal shift untuk banyak karyawan secara manual rawan bentrok: satu orang masuk dua shift di hari yang sama, kapasitas shift tidak terpenuhi, atau karyawan yang sedang cuti tetap dijadwalkan.",
    approach: [
      "Jadwal direpresentasikan sebagai struktur hari → shift → daftar karyawan, lalu dinilai dengan fungsi penalti. Kapasitas shift yang kurang, karyawan terjadwal ganda, dan bentrok dengan cuti masing-masing menambah penalti.",
      "Solusi awal dibangkitkan secara acak, lalu diperbaiki dengan Simulated Annealing — suhu awal 1000 dan pendinginan 0,98 per iterasi — sehingga sistem dapat menerima langkah sementara yang lebih buruk untuk keluar dari optimum lokal.",
      "Backend FastAPI menyimpan karyawan, shift, cuti, dan absensi. Frontend React memisahkan tampilan admin dan karyawan, termasuk ekspor jadwal ke PDF.",
    ],
    features: [
      "Generator jadwal untuk seluruh periode aktif dalam satu proses",
      "Fungsi penalti untuk kapasitas shift, jadwal ganda, dan cuti",
      "Pemisahan hak akses admin dan karyawan",
      "Dashboard ringkasan jam kerja dan distribusi shift",
      "Ekspor jadwal ke PDF",
      "Autentikasi dengan kata sandi ter-hash",
    ],
    stack: [
      { label: "Backend", items: ["FastAPI", "SQLAlchemy", "bcrypt"] },
      {
        label: "Algoritma",
        items: ["Simulated Annealing", "Fungsi penalti", "Constraint"],
      },
      {
        label: "Frontend",
        items: ["React 19", "Vite", "Recharts", "jsPDF"],
      },
      { label: "Data", items: ["SQLite", "SQLAlchemy ORM"] },
    ],
    outcome: [
      "Menghasilkan jadwal penuh untuk seluruh periode aktif dalam satu proses generate.",
      "Konflik kapasitas, jadwal ganda, dan cuti ditangani sebagai penalti yang dapat ditelusuri — bukan diperbaiki manual satu per satu.",
      "Alur admin dan karyawan terpisah, sehingga tiap peran hanya melihat data yang relevan.",
    ],
    links: {
      repo: "https://github.com/putraledger/SmartShift-Algo-SA",
    },
    media: [
      {
        src: `${IMG}/smartshift/01-dashboard.webp`,
        alt: "Dashboard HRD SmartShift dengan statistik karyawan dan grafik distribusi beban kerja.",
        caption:
          "Dashboard HRD: total karyawan, hari terjadwal, dan distribusi beban kerja per orang.",
        width: 1440,
        height: 900,
      },
      {
        src: `${IMG}/smartshift/02-data-karyawan.webp`,
        alt: "Halaman manajemen karyawan dengan formulir registrasi staf dan daftar akun.",
        caption:
          "Manajemen karyawan: registrasi akun, peran, dan daftar staf aktif.",
        width: 1440,
        height: 900,
      },
      {
        src: `${IMG}/smartshift/03-persetujuan-cuti.webp`,
        alt: "Halaman persetujuan cuti karyawan.",
        caption:
          "Persetujuan cuti: tanggal pengajuan dan alasan menjadi masukan bagi generator jadwal.",
        width: 1440,
        height: 900,
      },
      {
        src: `${IMG}/smartshift/04-dashboard-karyawan.webp`,
        alt: "Tampilan karyawan dengan shift hari ini dan tombol presensi digital.",
        caption:
          "Sisi karyawan: shift hari ini, presensi digital, dan riwayat pengajuan cuti.",
        width: 1440,
        height: 900,
      },
    ],
    featured: true,
    tint: "#8b6cff",
  },
  {
    slug: "antrian-mabar",
    title: "Sistem Antrian Mabar VIP",
    subtitle: "Antrian streaming yang adil: Fast Track, FIFO, dan empat slot per sesi.",
    year: "2026",
    categories: ["Web App", "Backend"],
    status: ["repo"],
    role: "Backend dan logika antrian — skema, queue engine, alur pemesanan",
    summary:
      "Mesin antrian untuk streamer: penonton mendapat urutan yang bisa dilacak, pembayaran tercatat, dan slot sesi tidak pernah kelebihan.",
    problem:
      "Antrian mabar dikelola lewat chat: urutan mudah tertimpa, penonton yang sudah membayar sulit dilacak, dan slot sesi sering kelebihan karena tidak ada satu sumber kebenaran.",
    approach: [
      "Menetapkan aturan urutan yang eksplisit: prioritas lebih kecil didahulukan (Fast Track = 1, Reguler = 2), lalu waktu masuk sebagai penentu FIFO.",
      "Membatasi satu sesi maksimal empat pemain aktif dengan menghitung status playing dan ready_check sebelum menarik antrian berikutnya.",
      "Memisahkan logika ke queue_engine.py agar bisa diuji tanpa antarmuka, lengkap dengan test_queue.py untuk kasus prioritas, FIFO, dan slot penuh.",
    ],
    features: [
      "Antrian prioritas Fast Track dan Reguler dengan FIFO sebagai penentu akhir",
      "Kapasitas empat slot aktif per sesi, dihitung dari status pemain",
      "Alur status: waiting → ready_check → playing",
      "Pemesanan, pembayaran, dan pelacakan order",
      "Dashboard streamer untuk memanggil dan memverifikasi pemain",
      "Unit test untuk aturan antrian",
    ],
    stack: [
      { label: "Backend", items: ["Flask", "SQLAlchemy", "SQLite"] },
      { label: "Logika", items: ["Priority queue", "FIFO", "State machine"] },
      { label: "Frontend", items: ["Jinja2", "HTML/CSS"] },
      { label: "Pengujian", items: ["unittest"] },
    ],
    outcome: [
      "Aturan antrian menjadi deterministik dan dapat diuji ulang.",
      "Streamer dapat melihat siapa yang berikutnya tanpa mencocokkan riwayat chat.",
      "Pembayaran dan status pemain tercatat pada satu alur yang sama.",
    ],
    links: {
      repo: "https://github.com/putraledger/SISTEM-ANTRIAN-MABAR-VIP",
    },
    media: [
      {
        src: `${IMG}/antrian-mabar/01-dashboard.webp`,
        alt: "Dashboard streamer dengan sesi bermain aktif dan antrian Fast Track.",
        caption:
          "Dashboard streamer: sesi aktif dan antrian Fast Track dipisahkan agar mudah dipanggil.",
        width: 1440,
        height: 900,
        variants: {
          light: `${IMG}/antrian-mabar/01-dashboard.webp`,
          dark: `${IMG}/antrian-mabar/01-dashboard-gelap.webp`,
        },
      },
      {
        src: `${IMG}/antrian-mabar/02-form-order.webp`,
        alt: "Formulir pemesanan mabar dengan pilihan layanan reguler dan fast track.",
        caption:
          "Form pemesanan: pilihan Reguler atau Fast Track dengan harga per match.",
        width: 1440,
        height: 900,
      },
      {
        src: `${IMG}/antrian-mabar/03-pembayaran.webp`,
        alt: "Halaman simulasi pembayaran dengan metode QRIS dan transfer bank.",
        caption:
          "Pembayaran: total dihitung dari jumlah match, lalu metode dipilih sebelum masuk antrian.",
        width: 1440,
        height: 900,
      },
      {
        src: `${IMG}/antrian-mabar/04-tracking.webp`,
        alt: "Halaman pelacakan antrian menampilkan status dan sisa sesi.",
        caption:
          "Pelacakan: penonton melihat posisi, status, dan sisa sesi tanpa bertanya di chat.",
        width: 1440,
        height: 900,
      },
    ],
    featured: true,
    tint: "#23c6a5",
  },
  {
    slug: "sobat",
    title: "SOBAT",
    subtitle: "Katalog sewa perlengkapan camping dan pendakian.",
    year: "2026",
    categories: ["Web App"],
    status: ["lokal"],
    role: "Full-stack — antarmuka, katalog, pengelolaan barang",
    summary:
      "Halaman katalog dengan harga sewa harian dan panel pengelolaan barang untuk usaha penyewaan alat outdoor.",
    problem:
      "Penyewaan alat outdoor masih dicatat manual, sehingga stok dan harga harian sulit dicek ulang oleh calon penyewa maupun pengelola.",
    approach: [
      "Membangun katalog publik yang menampilkan barang populer beserta harga sewa per hari.",
      "Menambahkan halaman data barang dan input barang agar pengelola dapat memperbarui stok tanpa menyentuh kode.",
      "Menyusun navigasi sederhana: beranda, tentang, data barang, dan input barang.",
    ],
    features: [
      "Halaman beranda dengan katalog barang populer",
      "Harga sewa per hari untuk setiap barang",
      "Form input barang baru",
      "Tabel data barang untuk pengelola",
      "Navigasi sisi penyewa dan sisi pengelola",
    ],
    stack: [
      { label: "Backend", items: ["PHP", "MySQL"] },
      { label: "Frontend", items: ["HTML/CSS", "JavaScript"] },
      { label: "Lingkungan", items: ["Localhost"] },
    ],
    outcome: [
      "Aplikasi berjalan lokal sebagai prototipe alur sewa.",
      "Struktur halaman memisahkan kebutuhan penyewa dan pengelola.",
    ],
    note:
      "Berjalan lokal (localhost). Screenshot diambil dari lingkungan pengembangan.",
    media: [
      {
        src: `${IMG}/sobat/01-katalog.webp`,
        alt: "Halaman beranda SOBAT dengan katalog perlengkapan camping dan harga sewa harian.",
        caption:
          "Beranda SOBAT: katalog barang populer dengan harga sewa per hari.",
        width: 1600,
        height: 792,
      },
    ],
    featured: true,
    tint: "#2f8f83",
  },
  {
    slug: "kazaelverse",
    title: "Kazaelverse",
    subtitle: "Channel edukasi sains dan sejarah — dari naskah sampai thumbnail.",
    year: "2026",
    categories: ["Konten"],
    status: ["live"],
    role: "Riset, penulisan naskah, narasi, penyuntingan, desain thumbnail",
    summary:
      "Produksi konten edukasi: riset, naskah, narasi, penyuntingan, dan desain thumbnail dengan identitas visual yang konsisten.",
    problem:
      "Topik sains dan sejarah sering disajikan sebagai daftar fakta. Tantangannya adalah merangkai cerita yang tetap akurat, enak didengar, dan punya alasan untuk ditonton sampai selesai.",
    approach: [
      "Menulis naskah dengan alur masalah → penjelasan → implikasi, bukan sekadar urutan fakta.",
      "Menjaga identitas visual yang sama di setiap thumbnail: tipografi besar, satu objek utama, dan kontras tinggi agar terbaca di layar kecil.",
      "Mengerjakan seluruh produksi sendiri sehingga keputusan naratif dan visual berada di satu tangan.",
    ],
    features: [
      "20 video edukasi tentang sains, sejarah alam semesta, dan bumi",
      "Naskah orisinal dengan riset mandiri",
      "Narasi dan penyuntingan audio",
      "Thumbnail konsisten dengan gaya tipografi yang sama",
      "Penjadwalan rilis",
    ],
    stack: [
      { label: "Produksi", items: ["Riset", "Penulisan naskah"] },
      { label: "Audio", items: ["Voice-over", "Penyuntingan"] },
      { label: "Visual", items: ["Desain thumbnail", "Identitas kanal"] },
      { label: "Distribusi", items: ["YouTube"] },
    ],
    outcome: [
      "20 video dipublikasikan dengan identitas visual yang konsisten.",
      "Alur produksi dari riset ke rilis berjalan rutin dan dapat diulang.",
    ],
    links: {
      extra: [
        { label: "Buka channel", href: "https://www.youtube.com/@kazaelverse" },
      ],
    },
    media: [
      {
        src: `${IMG}/kazaelverse/01-channel.webp`,
        alt: "Halaman channel YouTube Kazaelverse dengan banner dan daftar video edukasi.",
        caption:
          "Halaman channel: banner, identitas, dan deretan video edukasi yang diproduksi sendiri.",
        width: 1600,
        height: 784,
      },
    ],
    featured: true,
    tint: "#ff4d9d",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const categories = [
  "Semua",
  ...Array.from(new Set(projects.flatMap((project) => project.categories))),
];

export type ArchiveItem = {
  title: string;
  year: string;
  stack: string;
  note: string;
  status: "lokal" | "repo" | "arsip";
  href?: string;
};

/** Project yang tidak dibuatkan studi kasus, tetapi tetap didokumentasikan. */
export const archive: ArchiveItem[] = [
  {
    title: "shft-optimizer",
    year: "2026",
    stack: "Flask · Tailwind CSS · Simulated Annealing",
    note: "Versi awal penjadwalan shift: form karyawan, hari kerja, dan grafik konvergensi.",
    status: "repo",
    href: "https://github.com/putraledger/shft-optimizer",
  },
  {
    title: "tugasku-portal",
    year: "2026",
    stack: "Next.js · Prisma · PostgreSQL",
    note: "Portal manajemen tugas kampus dengan API internal. Deployment lama sudah tidak aktif.",
    status: "repo",
    href: "https://github.com/putraledger/tugasku-portal",
  },
  {
    title: "TugasGua",
    year: "2026",
    stack: "PHP · PostgreSQL",
    note: "Aplikasi manajemen tugas kelompok untuk mata kuliah RPL.",
    status: "repo",
    href: "https://github.com/putraledger/TugasGua",
  },
  {
    title: "TRNIME",
    year: "2026",
    stack: "HTML · CSS · JavaScript",
    note: "Latihan antarmuka layanan streaming anime dengan katalog dan halaman tonton.",
    status: "repo",
    href: "https://github.com/putraledger/TRNIME",
  },
  {
    title: "Acadify",
    year: "2026",
    stack: "React · Vite · Tailwind CSS",
    note: "Eksplorasi desain aplikasi edukasi hasil ekspor Figma. Sebagian komponen belum lengkap.",
    status: "repo",
    href: "https://github.com/putraledger/Acadify",
  },
  {
    title: "PBL Struktur Data",
    year: "2026",
    stack: "C++",
    note: "Implementasi struktur data untuk tugas berbasis proyek.",
    status: "repo",
    href: "https://github.com/putraledger/source-code-PBL-struktur-data",
  },
  {
    title: "BST Data Mahasiswa",
    year: "2026",
    stack: "C++",
    note: "Binary search tree untuk menyimpan dan mencari data mahasiswa.",
    status: "repo",
    href: "https://github.com/putraledger/SourceCode-BTS-Putra-Ari-Satria",
  },
  {
    title: "Stack — Bab 6",
    year: "2026",
    stack: "C++",
    note: "Implementasi stack untuk tugas struktur data.",
    status: "repo",
    href: "https://github.com/putraledger/Tugas-1-Struktur-Data-BAB-6-Stack",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
