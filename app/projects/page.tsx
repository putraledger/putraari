import type { Metadata } from "next";
import Link from "next/link";
import { ArchiveList } from "@/components/ArchiveList";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { Footer } from "@/components/sections/Footer";
import { archive, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Project",
  description:
    "Enam studi kasus: portal event kampus, sistem akademik, penjadwalan shift berbasis algoritma, antrian streaming, platform sewa alat, dan produksi konten.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="pb-16 pt-[124px] sm:pt-[150px]">
        <div className="wrap">
          <div className="mono flex items-center gap-2">
            <Link prefetch={false} href="/" className="hover:text-ink">
              Beranda
            </Link>
            <span className="h-px w-4 bg-line-strong" />
            <span className="text-accent">Indeks project</span>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="display lg:col-span-8 text-[clamp(2.4rem,5.6vw,4.1rem)]">
              Semua yang
              <br />
              sudah dibangun.
            </h1>
            <p className="max-w-[42ch] text-[13.5px] leading-relaxed text-muted lg:col-span-4 lg:justify-self-end">
              {projects.length} project dengan studi kasus, {archive.length}{" "}
              lainnya diarsipkan. Statusnya ditulis apa adanya: live, repo
              publik, atau hanya berjalan lokal.
            </p>
          </div>

          <div className="mt-12">
            <ProjectsExplorer />
          </div>

          <ArchiveList />

          <div className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <span className="mono text-[9px]">Catatan</span>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                Hanya project yang punya bukti jelas yang diberi studi kasus.
                Sisanya tetap dicatat di arsip agar tidak hilang.
              </p>
            </div>
            <div>
              <span className="mono text-[9px]">Legenda status</span>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                <strong className="font-medium text-ink">Live</strong> — dapat
                diakses publik. <strong className="font-medium text-ink">Repo publik</strong>{" "}
                — kode tersedia. <strong className="font-medium text-ink">Lokal</strong> — berjalan
                di mesin pengembangan.
              </p>
            </div>
            <div>
              <span className="mono text-[9px]">Repositori</span>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                Kode yang dipublikasikan tersedia di{" "}
                <a
                  className="underline-slide text-ink"
                  href="https://github.com/putraledger"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  github.com/putraledger
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
