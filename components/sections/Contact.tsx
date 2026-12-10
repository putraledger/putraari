import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

const socials = [
  {
    label: "GitHub",
    handle: "@putraledger",
    href: site.links.github,
    note: "Kode dan repositori publik",
  },
  {
    label: "YouTube",
    handle: "@kazaelverse",
    href: site.links.youtube,
    note: "Kanal edukasi sains & sejarah",
  },
];

export function Contact() {
  const rows = [
    ...socials,
    ...(site.email
      ? [
          {
            label: "Email",
            handle: site.email,
            href: `mailto:${site.email}`,
            note: "Jalur tercepat untuk menghubungi saya",
          },
        ]
      : []),
    {
      label: "CV",
      handle: "Ringkasan karier",
      href: "/cv/",
      note: "Lihat versi web atau cetak sebagai PDF",
    },
  ];

  return (
    <section id="kontak" className="section pb-24">
      <div className="wrap">
        <div className="hair" />
        <Reveal>
          <div className="pt-8">
            <span className="mono flex items-center gap-2">
              <span className="text-accent">05</span>
              <span className="h-px w-6 bg-line-strong" />
              Kontak
            </span>
            <h2 className="display mt-5 max-w-4xl text-[clamp(2.1rem,5vw,3.6rem)]">
              Punya masalah yang butuh sistem?{" "}
              <span className="text-accent">Mari bicara.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-[42ch] text-[14px] leading-[1.8] text-muted">
              Saya terbuka untuk magang, pekerjaan lepas, dan kolaborasi project
              web. Ceritakan masalah atau alur yang ingin dibangun — saya akan
              jawab dengan pendekatan yang paling masuk akal, bukan daftar
              teknologi.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {site.email ? (
                <a href={`mailto:${site.email}`} className="btn btn-primary">
                  Kirim email <span className="arrow">→</span>
                </a>
              ) : (
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-primary"
                >
                  Hubungi lewat GitHub <span className="arrow">→</span>
                </a>
              )}
              <Link prefetch={false} href="/cv/" className="btn">
                Lihat CV
              </Link>
            </div>
            <p className="mono mt-6 flex items-center gap-2 text-[9px]">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {site.available}
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="border-t border-line">
              {rows.map((row, index) => (
                <Reveal key={row.label} delay={index * 60}>
                  <Link prefetch={false}
                    href={row.href}
                    target={row.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      row.href.startsWith("http")
                        ? "noreferrer noopener"
                        : undefined
                    }
                    className="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:bg-ink/[0.02] sm:px-2"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="mono w-6 text-[9px] text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <span className="text-[15px] font-medium tracking-tight">
                          {row.label}
                        </span>
                        <span className="mt-1 block font-mono text-[11px] text-muted">
                          {row.handle}
                        </span>
                        <span className="mt-1 block text-[12px] text-muted">
                          {row.note}
                        </span>
                      </div>
                    </div>
                    <span className="text-[18px] text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-accent">
                      ↗
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
