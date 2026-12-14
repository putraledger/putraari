"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useReducedMotion } from "motion/react";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { categories, projects } from "@/content/projects";
import { cn } from "@/lib/utils";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export function ProjectsExplorer() {
  const [active, setActive] = useState("Semua");
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const list =
    active === "Semua"
      ? projects
      : projects.filter((project) => project.categories.includes(active));

  const labelNames = (on: boolean) => {
    const grid = gridRef.current;
    if (!grid) return;
    grid
      .querySelectorAll<HTMLElement>("[data-vt-project]")
      .forEach((card) => {
        card.style.viewTransitionName = on
          ? `project-${card.dataset.vtProject}`
          : "";
      });
  };

  const showCardsNow = () => {
    gridRef.current
      ?.querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((card) => {
        card.style.transition = "none";
        card.classList.add("in");
      });
  };

  const clearCardStyles = () => {
    gridRef.current
      ?.querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((card) => {
        card.style.transition = "";
      });
  };

  const changeCategory = (category: string) => {
    if (category === active) return;

    const doc = document as ViewTransitionDocument;
    if (!doc.startViewTransition || reduce) {
      setActive(category);
      return;
    }

    labelNames(true);
    document.documentElement.classList.add("vt-filter");
    const transition = doc.startViewTransition(() => {
      flushSync(() => setActive(category));
      labelNames(true);
      showCardsNow();
    });

    transition.finished
      .catch(() => {
        /* transisi dilewati: tetap bersihkan nama */
      })
      .finally(() => {
        document.documentElement.classList.remove("vt-filter");
        labelNames(false);
        clearCardStyles();
      });
  };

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
              onClick={() => changeCategory(category)}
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

      <div
        ref={gridRef}
        className="mt-8 grid gap-5 md:grid-cols-2"
        aria-live="polite"
      >
        {list.map((project, index) => (
          <div
            key={project.slug}
            data-vt-project={project.slug}
            className="h-full"
          >
            <Reveal delay={index * 50} className="h-full">
              <ProjectCard
                project={project}
                index={projects.findIndex((p) => p.slug === project.slug)}
              />
            </Reveal>
          </div>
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
