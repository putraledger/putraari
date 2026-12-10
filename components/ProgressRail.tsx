"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "tentang", label: "Tentang" },
  { id: "karya", label: "Karya" },
  { id: "keahlian", label: "Keahlian" },
  { id: "jejak", label: "Jejak" },
  { id: "kontak", label: "Kontak" },
];

export function ProgressRail() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 xl:flex"
      aria-hidden="true"
    >
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="group flex items-center gap-3"
          tabIndex={-1}
        >
          <span
            className={cn(
              "h-px transition-all duration-300",
              active === section.id
                ? "w-7 bg-accent"
                : "w-3 bg-line-strong group-hover:w-7",
            )}
          />
          <span
            className={cn(
              "font-mono text-[9px] uppercase tracking-[0.18em] transition-all duration-300",
              active === section.id
                ? "text-accent opacity-100"
                : "text-muted opacity-0 group-hover:opacity-100",
            )}
          >
            {section.label}
          </span>
        </a>
      ))}
    </div>
  );
}
