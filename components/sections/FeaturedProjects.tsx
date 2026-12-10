import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { archive, projects } from "@/content/projects";

/** Grid tiga kolom; pada layar lebar tiap kartu memakai 4 dari 12 kolom. */
export function FeaturedProjects() {
  return (
    <section id="karya" className="section">
      <div className="wrap">
        <SectionHead
          index="02"
          eyebrow="Karya pilihan"
          title="Enam sistem, enam masalah nyata."
          description="Setiap project di bawah punya masalah, keputusan teknis, dan hasil yang bisa ditelusuri."
          action={{ label: "Semua project", href: "/projects/" }}
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={(index % 3) * 60}
              className="h-full sm:col-span-1 lg:col-span-4"
            >
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-[13px] leading-relaxed text-muted">
              {archive.length} project lain tetap saya catat di arsip — termasuk
              latihan struktur data dan eksperimen antarmuka yang belum layak
              dijadikan studi kasus.
            </p>
            <Link prefetch={false}
              href="/projects/"
              className="group inline-flex items-center gap-2 text-[12.5px]"
            >
              <span className="underline-slide">Lihat semua project</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
