import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center pt-24">
      <div className="wrap text-center">
        <p className="mono text-accent">Error 404</p>
        <h1 className="display mt-4 text-[clamp(2.2rem,6vw,4rem)]">
          Halaman ini belum dibangun.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[13.5px] leading-relaxed text-muted">
          Alamat yang kamu buka tidak ada. Mungkin salah ketik, atau halaman ini
          memang belum sempat dibuat.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link prefetch={false} href="/" className="btn btn-primary">
            Kembali ke beranda
          </Link>
          <Link prefetch={false} href="/projects/" className="btn">
            Lihat project
          </Link>
        </div>
      </div>
    </section>
  );
}
