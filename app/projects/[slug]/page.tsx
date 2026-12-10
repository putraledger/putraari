import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Reveal } from "@/components/Reveal";
import { StatusTag } from "@/components/StatusTag";
import { Footer } from "@/components/sections/Footer";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project tidak ditemukan" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: {
      title: `${project.title} · ${site.name}`,
      description: project.summary,
      type: "article",
      images: [
        {
          url: `/og/${project.slug}.png`,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · ${site.name}`,
      description: project.summary,
      images: [`/og/${project.slug}.png`],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const [cover, ...gallery] = project.media;
  const links = [
    project.links?.live && {
      label: "Buka aplikasi",
      href: project.links.live,
      primary: true,
    },
    project.links?.repo && {
      label: "Lihat repositori",
      href: project.links.repo,
      primary: false,
    },
    ...(project.links?.extra?.map((item) => ({
      label: item.label,
      href: item.href,
      primary: false,
    })) ?? []),
  ].filter(Boolean) as { label: string; href: string; primary: boolean }[];

  return (
    <>
      <article className="pb-20 pt-[118px] sm:pt-[140px]">
        <div className="wrap">
          <div className="mono flex flex-wrap items-center gap-2">
            <Link prefetch={false} href="/" className="hover:text-ink">
              Beranda
            </Link>
            <span className="h-px w-3 bg-line-strong" />
            <Link prefetch={false} href="/projects/" className="hover:text-ink">
              Project
            </Link>
            <span className="h-px w-3 bg-line-strong" />
            <span className="text-accent">{project.title}</span>
          </div>

          <header className="mt-8 grid gap-8 border-b border-line pb-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mono flex flex-wrap items-center gap-x-4 gap-y-2">
                <span>{project.categories.join(" / ")}</span>
                {project.year ? (
                  <>
                    <span className="h-2.5 w-px bg-line" />
                    <span>{project.year}</span>
                  </>
                ) : null}
                <span className="h-2.5 w-px bg-line" />
                {project.status.map((kind) => (
                  <StatusTag key={kind} kind={kind} />
                ))}
              </div>

              <h1 className="display mt-5 text-[clamp(2.4rem,5.6vw,4.2rem)]">
                {project.title}
              </h1>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-muted">
                {project.subtitle}
              </p>

              {links.length ? (
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={
                        link.primary
                          ? "btn btn-primary"
                          : "btn"
                      }
                    >
                      {link.label} <span className="arrow">↗</span>
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-4">
              <dl className="border-t border-line lg:border-t-0">
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                  <dt className="mono text-[9px]">Peran</dt>
                  <dd className="max-w-[24ch] text-right text-[12.5px] leading-snug">
                    {project.role}
                  </dd>
                </div>
                {project.year ? (
                  <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                    <dt className="mono text-[9px]">Tahun</dt>
                    <dd className="text-[12.5px]">{project.year}</dd>
                  </div>
                ) : null}
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                  <dt className="mono text-[9px]">Status</dt>
                  <dd className="flex gap-3">
                    {project.status.map((kind) => (
                      <StatusTag key={kind} kind={kind} />
                    ))}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                  <dt className="mono text-[9px]">Kategori</dt>
                  <dd className="text-right text-[12.5px]">
                    {project.categories.join(", ")}
                  </dd>
                </div>
              </dl>
            </div>
          </header>

          {cover ? (
            <Reveal className="mt-10">
              <figure>
                <div className="frame">
                  <div className="frame-bar">
                    <span className="frame-dot" />
                    <span className="frame-dot" />
                    <span className="frame-dot" />
                    <span className="frame-url">
                      {project.links?.live?.replace(/^https?:\/\//, "") ??
                        `${project.slug} · lingkungan lokal`}
                    </span>
                  </div>
                  <div
                    className="relative w-full"
                    style={{
                      aspectRatio:
                        cover.width && cover.height
                          ? `${cover.width} / ${cover.height}`
                          : "16 / 10",
                    }}
                  >
                    <ProjectMedia
                      media={cover}
                      className="absolute inset-0 h-full"
                      sizes="(max-width: 1200px) 100vw, 1180px"
                      priority
                    />
                  </div>
                </div>
                {cover.caption ? (
                  <figcaption className="mono mt-3 text-[9px] leading-relaxed">
                    {cover.caption}
                  </figcaption>
                ) : null}
              </figure>
            </Reveal>
          ) : null}

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <Reveal>
                <section>
                  <h2 className="mono text-accent">01 · Masalah</h2>
                  <p className="mt-4 max-w-[62ch] text-[14.5px] leading-[1.85] text-muted">
                    {project.problem}
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section className="mt-12 border-t border-line pt-8">
                  <h2 className="mono text-accent">02 · Pendekatan</h2>
                  <ol className="mt-5 space-y-5">
                    {project.approach.map((paragraph, i) => (
                      <li
                        key={paragraph.slice(0, 24)}
                        className="grid grid-cols-[auto_1fr] gap-4"
                      >
                        <span className="mono pt-1 text-[9px]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="max-w-[62ch] text-[14px] leading-[1.85] text-muted">
                          {paragraph}
                        </p>
                      </li>
                    ))}
                  </ol>
                </section>
              </Reveal>

              <Reveal>
                <section className="mt-12 border-t border-line pt-8">
                  <h2 className="mono text-accent">03 · Fitur inti</h2>
                  <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-[13.5px] leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section className="mt-12 border-t border-line pt-8">
                  <h2 className="mono text-accent">04 · Hasil</h2>
                  <ul className="mt-5 space-y-3">
                    {project.outcome.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14px] leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              {project.note ? (
                <Reveal>
                  <div className="mt-10 border-l-2 border-accent bg-ink/[0.03] p-4">
                    <p className="mono text-[9px] text-accent">Catatan</p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                      {project.note}
                    </p>
                  </div>
                </Reveal>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <div className="border-t border-line pt-5">
                  <h2 className="mono text-[9px]">Stack</h2>
                  <dl className="mt-4 space-y-4">
                    {project.stack.map((group) => (
                      <div key={group.label}>
                        <dt className="text-[11px] text-muted">
                          {group.label}
                        </dt>
                        <dd className="mt-1.5 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span key={item} className="tag">
                              {item}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-8 border-t border-line pt-5">
                  <h2 className="mono text-[9px]">Tautan</h2>
                  <div className="mt-3 flex flex-col">
                    {links.length ? (
                      links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group flex items-center justify-between border-b border-line py-2.5 text-[12.5px] transition-colors hover:text-accent"
                        >
                          {link.label}
                          <span className="text-muted transition-transform group-hover:translate-x-0.5">
                            ↗
                          </span>
                        </a>
                      ))
                    ) : (
                      <p className="py-2 text-[12px] leading-relaxed text-muted">
                        Kode dan demo tidak dipublikasikan. Project berjalan di
                        lingkungan lokal.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {gallery.length ? (
            <div className="mt-16">
              <div className="hair" />
              <h2 className="mono mt-5">Tangkapan layar</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {gallery.map((item) => (
                  <figure key={item.src}>
                    <div className="frame">
                      <ProjectMedia
                        media={item}
                        className="aspect-[16/10]"
                        sizes="(max-width: 768px) 100vw, 560px"
                      />
                    </div>
                    {item.caption ? (
                      <figcaption className="mono mt-2.5 text-[9px] leading-relaxed">
                        {item.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-16 border-t border-line pt-8">
            <span className="mono text-[9px]">Project berikutnya</span>
            <Link
              prefetch={false}
              href={`/projects/${next.slug}/`}
              className="group mt-3 flex items-end justify-between gap-6"
            >
              <span className="display text-[clamp(1.8rem,4vw,2.8rem)] transition-colors group-hover:text-accent">
                {next.title}
              </span>
              <span className="pb-2 text-[20px] text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent">
                →
              </span>
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
