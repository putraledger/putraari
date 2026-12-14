import Link from "next/link";
import type { CSSProperties } from "react";
import { SystemSpecimen } from "@/components/SystemSpecimen";
import { site } from "@/content/site";
import type { Project } from "@/content/types";

const line = (index: number) =>
  ({ "--i": String(index) } as CSSProperties);

export function Hero({ windowProjects }: { windowProjects: Project[] }) {
  return (
    <section className="relative pb-16 pt-[124px] sm:pt-[150px]">
      <div className="wrap">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="mono hero-fade flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-2 text-ink">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                {site.available}
              </span>
            </div>

            <h1 className="display hero-title mt-7 text-[clamp(2.5rem,4.4vw,3.65rem)]">
              <span className="hero-line" style={line(0)}>
                <span>Saya membangun</span>
              </span>
              <span className="hero-line" style={line(1)}>
                <span>perangkat lunak</span>
              </span>
              <span className="hero-line" style={line(2)}>
                <span>
                  yang <span className="text-accent">selesai.</span>
                </span>
              </span>
            </h1>

            <p
              className="hero-fade mt-6 max-w-[46ch] text-[14.5px] leading-[1.75] text-muted"
              style={{ "--d": "420ms" } as CSSProperties}
            >
              {site.intro}
            </p>

            <div
              className="hero-fade mt-8 flex flex-wrap items-center gap-3"
              style={{ "--d": "520ms" } as CSSProperties}
            >
              <Link prefetch={false} href="#karya" className="btn btn-primary">
                Lihat karya <span className="arrow">→</span>
              </Link>
              <Link prefetch={false} href="#kontak" className="btn">
                Hubungi saya
              </Link>
            </div>

            <dl
              className="hero-fade mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-5"
              style={{ "--d": "620ms" } as CSSProperties}
            >
              <div>
                <dt className="mono text-[9px]">Lokasi</dt>
                <dd className="mt-1.5 text-[13px]">{site.location}</dd>
              </div>
              <div>
                <dt className="mono text-[9px]">Fokus</dt>
                <dd className="mt-1.5 text-[13px]">Backend & antarmuka</dd>
              </div>
              <div>
                <dt className="mono text-[9px]">Peran</dt>
                <dd className="mt-1.5 text-[13px]">
                  {site.role} / {site.roleSecondary}
                </dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div
              className="hero-fade mx-auto w-full max-w-[560px] lg:mx-0 lg:pl-6"
              style={{ "--d": "300ms" } as CSSProperties}
            >
              <SystemSpecimen items={windowProjects.slice(0, 3)} />
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="hair" />
          <div
            className="mono hero-fade flex flex-wrap items-baseline gap-y-1 py-4 text-[9px] leading-relaxed"
            style={{ "--d": "820ms" } as CSSProperties}
          >
            {site.stackLine.map((item, index) => (
              <span key={item} className="whitespace-nowrap">
                {item}
                {index < site.stackLine.length - 1 ? (
                  <span className="mx-2 text-line-strong" aria-hidden>
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
