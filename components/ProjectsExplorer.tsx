"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { categories, projects } from "@/content/projects";
import { cn } from "@/lib/utils";

export function ProjectsExplorer() {
  const [active, setActive] = useState("Semua");

  const list =
    active === "Semua"
      ? projects
      : projects.filter((project) => project.categories.includes(active));

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-3"
        role="group"
        aria-label="Filter kategori"
      >
        {categories.map((category) => {
          const count =
            category === "Semua"
              ? projects.length
              : projects.filter((project) =>
                  project.categories.includes(category),
                ).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={cn(
                "group inline-flex items-baseline gap-1.5 py-1 text-[12.5px] transition-colors",
                active === category
                  ? "text-ink"
                  : "text-muted hover:text-ink",
              )}
            >
              <span className="relative">
                {category}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px w-full origin-left bg-accent transition-transform duration-300",
                    active === category ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </span>
              <span className="font-mono text-[9px] text-muted">{count}</span>
            </button>
          );
        })}
        <span className="mono ml-auto hidden text-[8.5px] sm:block">
          {list.length} project ditampilkan
        </span>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2" aria-live="polite">
        {list.map((project, index) => (
          <Reveal key={project.slug} delay={index * 50} className="h-full">
            <ProjectCard
              project={project}
              index={projects.findIndex((p) => p.slug === project.slug)}
            />
          </Reveal>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="py-16 text-center text-[13px] text-muted">
          Belum ada project di kategori ini.
        </p>
      ) : null}
    </div>
  );
}
