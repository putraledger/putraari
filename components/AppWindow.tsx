"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/content/types";
import { cn, formatIndex } from "@/lib/utils";

type Props = {
  items: Project[];
};

export function AppWindow({ items }: Props) {
  const [active, setActive] = useState(0);
  const current = items[active];
  const media = current.media[0];
  const href = current.links?.live ?? current.links?.extra?.[0]?.href;
  const urlLabel = href
    ? href.replace(/^https?:\/\//, "")
    : `${current.slug} · lingkungan lokal`;

  if (!media) return null;

  return (
    <div className="tilt" style={{ perspective: "1200px" }}>
      <div className="frame">
        <div className="frame-bar">
          <span className="frame-dot" />
          <span className="frame-dot" />
          <span className="frame-dot" />
          <span className="frame-url">{urlLabel}</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
            className="ml-1 shrink-0 text-muted"
          >
            <path
              d="M14 4h6v6M20 4l-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="relative aspect-[1.95/1] overflow-hidden bg-bg-soft">
          <div key={current.slug} className="fade-in absolute inset-0">
            <Image
              src={media.variants?.dark ?? media.src}
              alt={media.alt}
              fill
              priority={active === 0}
              sizes="(max-width: 1024px) 100vw, 560px"
              className={cn(
                "object-cover object-top",
                media.variants?.light && "only-dark",
              )}
            />
            {media.variants?.light ? (
              <Image
                src={media.variants.light}
                alt={media.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="only-light object-cover object-top"
              />
            ) : null}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
            {current.title}
          </span>
          <span className="font-mono text-[10px] text-muted">
            {formatIndex(active)} / {formatIndex(items.length - 1)}
          </span>
        </div>

        <div className="flex items-stretch overflow-x-auto border-t border-line">
          {items.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={index === active}
              className={cn(
                "relative flex flex-1 items-center gap-2 whitespace-nowrap px-3 py-3 text-left text-[11px] transition-colors",
                index === active
                  ? "bg-ink/[0.04] text-ink"
                  : "text-muted hover:text-ink",
              )}
            >
              <span className="mono text-[9px]">
                {formatIndex(index)}
              </span>
              <span className="truncate">{item.title}</span>
              {index === active ? (
                <span className="absolute inset-x-0 top-0 h-px bg-accent" />
              ) : null}
            </button>
          ))}
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="grid shrink-0 place-items-center border-l border-line px-4 text-muted transition-colors hover:text-accent"
              aria-label={`Buka ${current.title}`}
            >
              ↗
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
