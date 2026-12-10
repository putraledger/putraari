import Link from "next/link";
import { AppWindow } from "@/components/AppWindow";
import { site } from "@/content/site";
import type { Project } from "@/content/types";

export function Hero({ windowProjects }: { windowProjects: Project[] }) {
  return (
    <section className="relative pb-16 pt-[124px] sm:pt-[150px]">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="mono flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-2 text-ink">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                {site.available}
              </span>
            </div>

            <h1 className="display mt-7 text-[clamp(2.5rem,4.4vw,3.65rem)]">
              Saya membangun
              <br />
              perangkat lunak
              <br />
              yang <span className="text-accent">selesai.</span>
            </h1>

            <p className="mt-6 max-w-[46ch] text-[14.5px] leading-[1.75] text-muted">
              {site.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link prefetch={false} href="#karya" className="btn btn-primary">
                Lihat karya <span className="arrow">→</span>
              </Link>
              <Link prefetch={false} href="#kontak" className="btn">
                Hubungi saya
              </Link>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-5">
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

          <div className="lg:col-span-6">
            <div className="lg:pl-6">
              <AppWindow items={windowProjects.slice(0, 3)} />
              <p className="mono mt-4 text-[8.5px] leading-relaxed sm:text-right">
                Tangkapan layar asli dari aplikasi · klik tab untuk berganti
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="hair" />
          <div className="mono flex flex-wrap items-center gap-x-6 gap-y-2 py-4 text-[9px]">
            {site.stackLine.map((item, index) => (
              <span key={item} className="flex items-center gap-6">
                {index > 0 ? (
                  <span className="h-2.5 w-px bg-line" aria-hidden />
                ) : null}
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
