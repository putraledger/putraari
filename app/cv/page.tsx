import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import {
  certifications,
  cvSkills,
  education,
  experience,
  interests,
  languages,
  profile,
} from "@/content/cv";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "CV",
  description: `CV ${site.name}, ${site.headlineRole}. IPK 3.79, full-stack developer, dan kreator konten.`,
  alternates: { canonical: "/cv/" },
};

const selectedProjects = projects.slice(0, 4);

export default function CvPage() {
  const contacts = [
    site.location,
    site.email,
    site.phone,
    "github.com/putraledger",
    "youtube.com/@kazaelverse",
    "putraari.vercel.app",
  ];

  return (
    <div className="cv-page pb-24 pt-[100px] sm:pt-[120px]">
      <div className="wrap">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="mono flex items-center gap-2">
            <Link prefetch={false} href="/" className="hover:text-ink">
              Beranda
            </Link>
            <span className="h-px w-3 bg-line-strong" />
            <span className="text-accent">CV</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/cv/putra-ari-satria-cv.pdf"
              download
              className="btn btn-primary"
            >
              Unduh PDF <span className="arrow">↓</span>
            </a>
            <PrintButton />
          </div>
        </div>

        <article className="cv-paper" id="cv-document">
          <header className="cv-head">
            <div>
              <h1>{site.name}</h1>
              <p className="cv-role">{site.headlineRole}</p>
            </div>
            <div className="cv-contact">
              {contacts.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </header>

          <section className="cv-section">
            <h2>Profil</h2>
            <p>{profile}</p>
          </section>

          <section className="cv-section">
            <h2>Pendidikan</h2>
            <div className="cv-list">
              {education.map((item) => (
                <div key={`${item.period}-${item.title}`} className="cv-item">
                  <div className="cv-item-head">
                    <h3>{item.title}</h3>
                    <span className="cv-period">{item.period}</span>
                  </div>
                  <p className="cv-sub">
                    {item.institution}
                    {item.detail ? ` · ${item.detail}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h2>Pengalaman</h2>
            <div className="cv-list">
              {experience.map((item) => (
                <div key={`${item.period}-${item.title}`} className="cv-item">
                  <div className="cv-item-head">
                    <h3>
                      {item.title} di {item.org}
                    </h3>
                    <span className="cv-period">{item.period}</span>
                  </div>
                  <ul className="cv-bullets">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h2>Proyek terpilih</h2>
            <div className="cv-list">
              {selectedProjects.map((project) => (
                <div key={project.slug} className="cv-item">
                  <div className="cv-item-head">
                    <h3>{project.title}</h3>
                    {project.year ? (
                      <span className="cv-period">{project.year}</span>
                    ) : null}
                  </div>
                  <p>{project.summary}</p>
                  <p className="cv-stack">
                    {project.stack
                      .flatMap((group) => group.items)
                      .slice(0, 6)
                      .join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h2>Keahlian</h2>
            <div className="cv-skills">
              {cvSkills.map((group) => (
                <p key={group.label}>
                  <strong>{group.label}:</strong> {group.items.join(", ")}
                </p>
              ))}
              <p>
                <strong>Bahasa:</strong>{" "}
                {languages
                  .map((language) => `${language.name} (${language.level})`)
                  .join(", ")}
              </p>
              <p>
                <strong>Minat:</strong> {interests.join(" · ")}
              </p>
            </div>
          </section>

          {certifications.length ? (
            <section className="cv-section">
              <h2>Sertifikasi</h2>
              <ul className="cv-bullets">
                {certifications.map((item) => (
                  <li key={`${item.year}-${item.name}`}>
                    {item.name} ({item.year})
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>
      </div>
    </div>
  );
}
