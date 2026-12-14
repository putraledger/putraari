"use client";

import Image from "next/image";
import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { animate } from "animejs/animation";
import { StatusTag } from "@/components/StatusTag";
import type { Project } from "@/content/types";
import { cn, formatIndex } from "@/lib/utils";

type LayerKey = "interface" | "logic" | "data";

type Layer = {
  key: LayerKey;
  no: string;
  label: string;
  note: string;
  meta: string;
  items: string[];
};

type Props = {
  items: Project[];
};

const AUTO_MS = 9000;
const EASE = [0.22, 1, 0.36, 1] as const;

const tabLabels: Record<string, string> = {
  "unperba-event": "UNPERBA",
  simatu: "SIMATU",
  smartshift: "SMARTSHIFT",
};

const layerCopy: Record<LayerKey, { label: string; note: string }> = {
  interface: {
    label: "Antarmuka",
    note: "Yang dilihat dan dipakai.",
  },
  logic: {
    label: "Logika",
    note: "API, aturan, dan algoritma.",
  },
  data: {
    label: "Data",
    note: "Skema yang menjaga data.",
  },
};

function pickItems(groups: { items: string[] }[]) {
  return Array.from(new Set(groups.flatMap((group) => group.items))).slice(
    0,
    4,
  );
}

function groupName(groups: { label: string }[], fallback: string) {
  const labels = Array.from(new Set(groups.map((group) => group.label)));
  return labels.length ? labels.join(" + ") : fallback;
}

function buildLayers(project: Project): Layer[] {
  const data = project.stack.filter((group) =>
    /^(basis data|data)$/i.test(group.label.trim()),
  );
  const logic = [
    ...project.stack.filter((group) => /algoritma/i.test(group.label)),
    ...project.stack.filter((group) =>
      /backend|logika|integrasi/i.test(group.label),
    ),
  ];
  const ui = project.stack.filter((group) =>
    /frontend|antarmuka|visual|produksi/i.test(group.label),
  );

  return [
    {
      key: "interface",
      no: "03",
      ...layerCopy.interface,
      meta: `${project.media.length} tangkapan`,
      items: pickItems(ui),
    },
    {
      key: "logic",
      no: "02",
      ...layerCopy.logic,
      meta: groupName(logic, "Logika"),
      items: pickItems(logic),
    },
    {
      key: "data",
      no: "01",
      ...layerCopy.data,
      meta: groupName(data, "Data"),
      items: pickItems(data),
    },
  ];
}

export function SystemSpecimen({ items }: Props) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [layer, setLayer] = useState<LayerKey>("interface");
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.3 });
  const spineRef = useRef<HTMLDivElement>(null);
  const packetRef = useRef<HTMLSpanElement>(null);
  const nodes = useRef<Partial<Record<LayerKey, HTMLSpanElement | null>>>({});

  const current = items[active];
  const media = current?.media[0];
  const primaryLink = current?.links?.live
    ? { href: current.links.live, label: "Buka aplikasi" }
    : current?.links?.repo
      ? { href: current.links.repo, label: "Buka repositori" }
      : current?.links?.extra?.[0]
        ? {
            href: current.links.extra[0].href,
            label: current.links.extra[0].label,
          }
        : null;
  const layers = useMemo(
    () => (current ? buildLayers(current) : []),
    [current],
  );
  const layerInfo = layers.find((item) => item.key === layer) ?? layers[0];
  const auto = playing && !hovered && !focused && inView && items.length > 1;

  useEffect(() => {
    if (!auto || reduce) return;
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % items.length);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [auto, active, items.length, reduce]);

  useEffect(() => {
    if (reduce || !inView) return;
    const spine = spineRef.current;
    const packet = packetRef.current;
    const node = nodes.current[layer];
    if (!spine || !packet || !node) return;

    let animation: ReturnType<typeof animate> | undefined;
    let frame = 0;

    frame = window.requestAnimationFrame(() => {
      const spineRect = spine.getBoundingClientRect();
      const nodeRect = node.getBoundingClientRect();
      if (!spineRect.height) return;

      const start = spineRect.height - 8;
      const end =
        nodeRect.top - spineRect.top + nodeRect.height / 2 - 3;

      packet.style.transform = `translateY(${start}px)`;
      packet.style.opacity = "1";

      animation = animate(packet, {
        translateY: [start, end],
        opacity: [1, 1, 0],
        duration: 1250,
        delay: 300,
        ease: "inOutSine",
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      animation?.revert();
    };
  }, [active, layer, reduce, inView]);

  if (!current || !media || !layerInfo) return null;

  const stopAuto = () => setPlaying(false);

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerCancel={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!current || !event.currentTarget.contains(event.relatedTarget as Node)) {
          setFocused(false);
        }
      }}
      className="relative"
    >
      <div className="specimen relative overflow-hidden">
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-1.5">
          <span className="mono whitespace-nowrap text-[8px] tracking-[0.18em] text-ink/80">
            FIG. 01 — Spesimen
          </span>
          <span className="mono hidden whitespace-nowrap text-[7.5px] sm:block">
            Data → Antarmuka
          </span>
        </div>

        <div
          id="specimen-panel"
          role="tabpanel"
          aria-label={`Spesimen ${current.title}`}
        >
          <header className="flex flex-col gap-2 border-b border-line px-4 py-2.5 xl:flex-row xl:items-start xl:justify-between xl:gap-4">
            <div className="min-w-0">
              <h2 className="display truncate text-[clamp(1.3rem,2.1vw,1.65rem)]">
                {current.title}
              </h2>
              <p className="specimen-caption mono mt-1 truncate">
                {current.categories.join(" / ")}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 xl:flex-col xl:items-end xl:justify-start xl:gap-1.5">
              <span className="mono shrink-0 text-[8px]">
                NO. {formatIndex(active)} / {formatIndex(items.length - 1)}
                {current.year ? (
                  <span className="hidden min-[360px]:inline">
                    {" "}
                    · {current.year}
                  </span>
                ) : null}
              </span>
              <div className="flex flex-nowrap gap-x-2 gap-y-1 xl:justify-end">
                {current.status.map((status) => (
                  <StatusTag key={status} kind={status} />
                ))}
              </div>
            </div>
          </header>

          <div ref={spineRef} className="relative grid grid-cols-[42px_1fr]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-3 left-[21px] w-px -translate-x-1/2 overflow-hidden"
            >
              <span className="specimen-line block h-full w-full" />
            </div>

            {layers.map((item, index) => {
              const selected = item.key === layer;
              return (
                <Fragment key={item.key}>
                  <div className="relative flex justify-center border-r border-line pt-4">
                    <span
                      ref={(element) => {
                        nodes.current[item.key] = element;
                      }}
                      data-active={selected ? "true" : undefined}
                      className="specimen-node"
                    >
                      {item.no}
                    </span>
                  </div>

                  <section
                    className={cn(
                      "min-w-0",
                      index > 0 && "border-t border-line",
                      selected && "bg-accent/[0.025]",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setLayer(item.key)}
                      aria-pressed={selected}
                      aria-label={`Sorot lapisan ${item.label}`}
                      className="group flex w-full items-center justify-between gap-3 px-4 pb-1.5 pt-2.5 text-left"
                    >
                      <span className="flex min-w-0 items-baseline gap-2.5">
                        <span
                          className={cn(
                            "mono text-[8px] transition-colors",
                            selected ? "text-accent" : "text-muted",
                          )}
                        >
                          {item.no}
                        </span>
                        <span
                          className={cn(
                            "text-[12px] font-medium tracking-tight transition-colors",
                            selected ? "text-ink" : "text-muted group-hover:text-ink",
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                      <span className="mono hidden shrink-0 text-[7.5px] text-muted sm:block">
                        {item.meta}
                      </span>
                    </button>

                    <div className="px-4 pb-3">
                      {item.key === "interface" ? (
                        <InterfaceArtifact
                          project={current}
                          active={active}
                          reduce={Boolean(reduce)}
                        />
                      ) : (
                        <LayerItems items={item.items} />
                      )}
                    </div>
                  </section>
                </Fragment>
              );
            })}

            <span ref={packetRef} aria-hidden className="specimen-packet" />
          </div>
        </div>

        <div className="relative border-t border-line">
          <div className="absolute inset-x-0 top-0 h-px bg-line" aria-hidden>
            <span
              key={`${active}-${auto ? "run" : "idle"}`}
              className="frame-progress motion-hide block h-full bg-accent"
              style={{
                animationPlayState: auto ? "running" : "paused",
                animationDuration: `${AUTO_MS}ms`,
              }}
            />
          </div>

          <div className="flex items-stretch">
            <div
              role="tablist"
              aria-label="Pilih project"
              onKeyDown={(event) => {
                if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) {
                  return;
                }
                event.preventDefault();
                let next = active;
                if (event.key === "ArrowRight")
                  next = (active + 1) % items.length;
                if (event.key === "ArrowLeft")
                  next = (active - 1 + items.length) % items.length;
                if (event.key === "Home") next = 0;
                if (event.key === "End") next = items.length - 1;
                setActive(next);
                setPlaying(false);
                window.requestAnimationFrame(() => {
                  document
                    .getElementById(`specimen-tab-${items[next].slug}`)
                    ?.focus();
                });
              }}
              className="flex min-w-0 flex-1 items-stretch"
            >
              {items.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.slug}
                    id={`specimen-tab-${item.slug}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="specimen-panel"
                    aria-label={item.title}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => {
                      setActive(index);
                      stopAuto();
                    }}
                    className={cn(
                      "relative flex min-w-0 flex-1 items-center justify-center gap-2 px-2 py-2 transition-colors",
                      selected
                        ? "bg-ink/[0.04] text-ink"
                        : "text-muted hover:text-ink",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1 w-1 shrink-0 rounded-full",
                        selected ? "bg-accent" : "bg-line-strong",
                      )}
                    />
                    <span className="mono text-[8px]">{formatIndex(index)}</span>
                    <span
                      className="hidden truncate text-[10.5px] sm:inline"
                      title={item.title}
                    >
                      {tabLabels[item.slug] ?? item.title.split(/\s+/)[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {primaryLink ? (
              <a
                href={primaryLink.href}
                target="_blank"
                rel="noreferrer noopener"
                className="grid w-10 shrink-0 place-items-center border-l border-line text-muted transition-colors hover:text-accent"
                aria-label={`${primaryLink.label}: ${current.title}`}
              >
                ↗
              </a>
            ) : null}

            {items.length > 1 ? (
              <button
                type="button"
                onClick={() => setPlaying((value) => !value)}
                aria-label={
                  playing
                    ? "Jeda pratinjau otomatis"
                    : "Lanjutkan pratinjau otomatis"
                }
                title={playing ? "Jeda" : "Lanjutkan"}
                className="motion-hide grid w-10 shrink-0 place-items-center border-l border-line text-muted transition-colors hover:text-ink"
              >
                {playing ? (
                  <svg width="7" height="8" viewBox="0 0 7 8" aria-hidden>
                    <rect width="2" height="8" fill="currentColor" />
                    <rect x="5" width="2" height="8" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="7" height="8" viewBox="0 0 7 8" aria-hidden>
                    <path d="M0 0l7 4-7 4z" fill="currentColor" />
                  </svg>
                )}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-3 px-1">
        <div aria-live="polite" className="min-h-[1.4em]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={layer}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
              className="specimen-caption mono leading-relaxed"
            >
              <span className="text-accent">
                {layerInfo.no} / {layerInfo.label}
              </span>{" "}
              — {layerInfo.note}
            </motion.p>
          </AnimatePresence>
        </div>
        <p className="specimen-caption mono mt-1 leading-relaxed text-muted">
          Pilih lapisan ·{" "}
          {playing ? (
            <>
              <span className="motion-on">
                {auto ? "berganti otomatis" : "dijeda sementara"}
              </span>
              <span className="motion-off">pratinjau statis</span>
            </>
          ) : (
            "dijeda"
          )}
        </p>
      </div>
    </div>
  );
}

function InterfaceArtifact({
  project,
  active,
  reduce,
}: {
  project: Project;
  active: number;
  reduce: boolean;
}) {
  const media = project.media[0];
  if (!media) return null;

  const href = project.links?.live ?? project.links?.extra?.[0]?.href;
  const urlLabel = href
    ? href.replace(/^https?:\/\//, "")
    : `${project.slug} · lingkungan lokal`;

  return (
    <div>
      <div className="overflow-hidden border border-line bg-bg-soft">
        <div className="flex items-center gap-1.5 border-b border-line px-2 py-1.5">
          <span className="h-1 w-1 rounded-full bg-line-strong" />
          <span className="h-1 w-1 rounded-full bg-line-strong" />
          <span className="h-1 w-1 rounded-full bg-line-strong" />
          <span className="frame-url !ml-1 !py-0.5 text-[8px]">{urlLabel}</span>
        </div>
        <div className="relative aspect-[2.25/1] overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
              className="absolute inset-0"
            >
              <Image
                src={media.variants?.dark ?? media.src}
                alt={media.alt}
                fill
                loading={active === 0 ? "eager" : "lazy"}
                fetchPriority={active === 0 ? "high" : "auto"}
                sizes="(max-width: 1024px) 100vw, 500px"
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
                  loading={active === 0 ? "eager" : "lazy"}
                  fetchPriority={active === 0 ? "high" : "auto"}
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="only-light object-cover object-top"
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="specimen-caption mono mt-1.5 hidden items-center justify-between gap-4 sm:flex">
        <span className="min-w-0 truncate">{media.caption ?? media.alt}</span>
        <span className="shrink-0 text-muted">{formatIndex(active)}</span>
      </div>
    </div>
  );
}

function LayerItems({ items }: { items: string[] }) {
  if (!items.length) {
    return <p className="mono text-[8px] text-muted">Tidak ada data.</p>;
  }

  return (
    <ul className="grid min-h-[84px] grid-cols-1 gap-x-4 gap-y-1.5 sm:min-h-[39px] sm:grid-cols-2">
      {items.map((item, index) => (
        <li key={item} className="flex min-w-0 items-baseline gap-2">
          <span className="mono w-3 shrink-0 text-[7.5px] text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="truncate text-[11px] text-ink/80" title={item}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
