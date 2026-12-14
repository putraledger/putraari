import Link from "next/link";
import type { Project } from "@/content/types";
import { cn, formatIndex } from "@/lib/utils";
import { ProjectMedia } from "./ProjectMedia";
import { StatusTag } from "./StatusTag";
import { Tilt } from "./Tilt";

const monograms: Record<string, string> = {
  "antrian-mabar": "AM",
  sobat: "SB",
  kazaelverse: "KV",
};

function monogramFor(project: Project) {
  if (monograms[project.slug]) return monograms[project.slug];
  return project.title
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Cover({ project, index }: { project: Project; index: number }) {
  const media = project.media[0];

  if (media) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <ProjectMedia
          media={media}
          className="absolute inset-0 h-full [&_img]:group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
    );
  }

  const stack = project.stack.flatMap((group) => group.items).slice(0, 5);

  return (
    <div
      className="relative aspect-[16/10] overflow-hidden border-b border-line"
      style={{
        background: `radial-gradient(120% 110% at 15% 0%, ${
          project.tint ?? "var(--accent)"
        }22, transparent 62%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, var(--line) 0 1px, transparent 1px 26px)",
        }}
      />

      <span
        className="display pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 select-none text-[clamp(6.5rem,13vw,9.5rem)] leading-none tracking-[-0.08em] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        style={{
          color: project.tint ?? "var(--accent)",
          opacity: 0.16,
        }}
        aria-hidden
      >
        {monogramFor(project)}
      </span>

      <span
        className="pointer-events-none absolute inset-3 border border-line/70"
        aria-hidden
      />

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="mono text-[9.5px]">Sampul tipografi</span>
          <span className="mono text-[9.5px]">{formatIndex(index)}</span>
        </div>
        <div className="max-w-[75%] space-y-1.5">
          {stack.map((item, i) => (
            <div key={item} className="flex items-center gap-2.5">
              <span
                className="h-px w-4 shrink-0"
                style={{
                  background:
                    i === 0
                      ? project.tint ?? "var(--accent)"
                      : "var(--line-strong)",
                }}
              />
              <span className="font-mono text-[11px] tracking-wide text-muted">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type Props = {
  project: Project;
  index: number;
  className?: string;
};

export function ProjectCard({ project, index, className }: Props) {
  const stack = project.stack.flatMap((group) => group.items).slice(0, 3);

  return (
    <Tilt className={cn("card group h-full", className)}>
      <article className="h-full">
        <Link
          prefetch={false}
          href={`/projects/${project.slug}/`}
          className="flex h-full flex-col"
          aria-label={`${project.title} · lihat studi kasus`}
        >
        <Cover project={project} index={index} />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {project.year ? (
              <>
                <span className="mono text-[9.5px] text-ink/70">
                  {project.year}
                </span>
                <span className="h-2.5 w-px bg-line" />
              </>
            ) : null}
            {project.status.map((kind) => (
              <StatusTag key={kind} kind={kind} />
            ))}
          </div>

          <h3 className="display mt-3 text-[clamp(1.4rem,2.2vw,1.75rem)]">
            {project.title}
          </h3>
          <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {stack.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
            <span className="text-[12px] text-muted transition-colors group-hover:text-ink">
              Lihat studi kasus
            </span>
            <span className="text-[15px] text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent">
              →
            </span>
          </div>
        </div>
        </Link>
      </article>
    </Tilt>
  );
}
