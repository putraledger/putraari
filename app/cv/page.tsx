import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { Footer } from "@/components/sections/Footer";
import { certifications, education, experience, interests } from "@/content/cv";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { statusLabel } from "@/content/types";

export const metadata: Metadata = {
  title: "CV",
  description: `Ringkasan karier ${site.name} — ${site.role}.`,
  alternates: { canonical: "/cv/" },
};

export default function CvPage() {
  const contacts = [
    { label: "Lokasi", value: site.location, href: undefined },
    { label: "GitHub", value: "github.com/putraledger", href: site.links.github },
    { label: "YouTube", value: "@kazaelverse", href: site.links.youtube },
    ...(site.email
      ? [{ label: "Email", value: site.email, href: `mailto:${site.email}` }]
      : []),
  ];

  return (
    <>
      <div className="cv-shell pb-20 pt-[118px] sm:pt-[140px]">
        <div className="wrap">
          <div className="mono flex items-center gap-2 no-print">
            <Link prefetch={false} href="/" className="hover:text-ink">
              Beranda
            </Link>
            <span className="h-px w-3 bg-line-strong" />
            <span className="text-accent">CV</span>
          </div>

          <header className="mt-6 flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="display text-[clamp(2.4rem,5.4vw,3.8rem)]">
                {site.name}
              </h1>
              <p className="mt-2 text-[14px] text-muted">
                {site.role} · {site.roleSecondary}
              </p>
            </div>
            <PrintButton />
          </header>

          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 py-3">
            {contacts.map((item) => (
              <div key={item.label} className="flex items-baseline gap-2">
                <span className="mono text-[8.5px]">{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="underline-slide text-[12px]"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noreferrer noopener"
                        : undefined
                    }
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-[12px]">{item.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <section>
                <h2 className="mono border-t border-line pt-4 text-accent">
                  Ringkasan
                </h2>
                <p className="mt-3 max-w-[68ch] text-[14px] leading-[1.85] text-muted">
                  {site.intro}
                </p>
              </section>

              <section className="mt-10">
                <h2 className="mono border-t border-line pt-4 text-accent">
                  Project terpilih
                </h2>
                <div className="mt-4 divide-y divide-line">
                  {projects.map((project) => (
                    <div key={project.slug} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[14.5px] font-medium">
                          {project.title}
                          <span className="ml-2 font-mono text-[10px] font-normal text-muted">
                            {project.year}
                          </span>
                        </h3>
                        <span className="mono text-[8.5px]">
                          {project.status
                            .map((status) => statusLabel[status])
                            .join(" · ")}
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                        {project.summary}
                      </p>
                      <p className="mono mt-1.5 text-[8.5px] leading-relaxed">
                        {project.stack
                          .flatMap((group) => group.items)
                          .slice(0, 7)
                          .join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {experience.length ? (
                <section className="mt-10">
                  <h2 className="mono border-t border-line pt-4 text-accent">
                    Pengalaman
                  </h2>
                  <div className="mt-4 space-y-5">
                    {experience.map((item) => (
                      <div key={`${item.period}-${item.title}`}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[14px] font-medium">
                            {item.title} — {item.org}
                          </h3>
                          <span className="mono text-[8.5px]">
                            {item.period}
                          </span>
                        </div>
                        <ul className="mt-2 space-y-1.5">
                          {item.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-2.5 text-[12.5px] leading-relaxed text-muted"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-line-strong" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {education.length ? (
                <section className="mt-10">
                  <h2 className="mono border-t border-line pt-4 text-accent">
                    Pendidikan
                  </h2>
                  <div className="mt-4 space-y-4">
                    {education.map((item) => (
                      <div key={`${item.period}-${item.title}`}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[14px] font-medium">
                            {item.title}
                          </h3>
                          <span className="mono text-[8.5px]">
                            {item.period}
                          </span>
                        </div>
                        <p className="text-[12.5px] text-muted">
                          {item.institution}
                          {item.detail ? ` — ${item.detail}` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <section>
                <h2 className="mono border-t border-line pt-4 text-accent">
                  Keahlian
                </h2>
                <div className="mt-4 space-y-4">
                  {skillGroups.map((group) => (
                    <div key={group.title}>
                      <h3 className="mono text-[8.5px] text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                        {group.items.map((item) => item.name).join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {certifications.length ? (
                <section className="mt-8">
                  <h2 className="mono border-t border-line pt-4 text-accent">
                    Sertifikasi
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {certifications.map((item) => (
                      <li
                        key={`${item.year}-${item.name}`}
                        className="text-[12px] text-muted"
                      >
                        <span className="mono mr-2 text-[8.5px]">
                          {item.year}
                        </span>
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <section className="mt-8">
                <h2 className="mono border-t border-line pt-4 text-accent">
                  Minat
                </h2>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">
                  {interests.join(" · ")}
                </p>
              </section>

              <section className="mt-8">
                <h2 className="mono border-t border-line pt-4 text-accent">
                  Tautan
                </h2>
                <div className="mt-3 flex flex-col">
                  <a
                    href={site.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="border-b border-line py-2 text-[12px] transition-colors hover:text-accent"
                  >
                    github.com/putraledger
                  </a>
                  <a
                    href={site.links.youtube}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="border-b border-line py-2 text-[12px] transition-colors hover:text-accent"
                  >
                    youtube.com/@kazaelverse
                  </a>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
