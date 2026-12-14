"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setScrolled(top > 12);
      setProgress(Math.min(1, top / height));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;
    if (open) {
      main.setAttribute("inert", "");
    } else {
      main.removeAttribute("inert");
    }
    return () => main.removeAttribute("inert");
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return;

    const elements = nav
      .map((item) => item.href.split("#")[1])
      .filter(Boolean)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <header
        data-scrolled={scrolled}
        className="nav-shell fixed inset-x-0 top-0 z-50"
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-6">
          <Link
            prefetch={false}
            href="/"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3"
            aria-label={`${site.displayName} · beranda`}
          >
            <span className="relative grid h-9 w-9 place-items-center border border-line-strong bg-bg text-[13px] font-semibold tracking-tight transition-colors group-hover:border-accent">
              {site.initials}
              <span className="absolute -right-1 -top-1 h-1.5 w-1.5 bg-accent" />
            </span>
            <span className="leading-none">
              <span className="block text-[13.5px] font-semibold tracking-tight">
                {site.displayName}
              </span>
              <span className="mono mt-1 block text-[9px] tracking-[0.2em]">
                {site.role}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
            {nav.map((item) => {
              const id = item.href.split("#")[1] ?? "";
              const isActive = pathname === "/" && activeSection === id;
              return (
                <Link
                  prefetch={false}
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative text-[12.5px] transition-colors",
                    isActive
                      ? "text-ink"
                      : "underline-slide text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-section"
                      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute -bottom-2 left-0 right-0 h-px bg-accent"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              prefetch={false}
              href="/cv/"
              onClick={() => setOpen(false)}
              className="hidden h-9 items-center border border-line px-4 text-[12px] transition-colors hover:border-ink sm:flex"
            >
              CV
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-9 w-9 place-items-center border border-line md:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Tutup menu" : "Buka menu"}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-ink transition-transform duration-300",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-1.5 h-px w-full bg-ink transition-opacity duration-200",
                    open && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-ink transition-transform duration-300",
                    open ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          className="h-px origin-left bg-accent transition-transform duration-150"
          style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
          aria-hidden="true"
        />
      </header>

      <div
        id="menu-mobile"
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pb-10 pt-24 transition-[opacity,visibility] duration-300 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="flex flex-col" aria-label="Navigasi seluler">
          {nav.map((item, index) => (
            <Link prefetch={false}
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-line py-5 text-[26px] tracking-tight"
            >
              <span>{item.label}</span>
              <span className="mono">{String(index + 1).padStart(2, "0")}</span>
            </Link>
          ))}
          <Link prefetch={false}
            href="/cv/"
            onClick={() => setOpen(false)}
            className="flex items-baseline justify-between border-b border-line py-5 text-[26px] tracking-tight"
          >
            <span>CV</span>
            <span className="mono">PDF</span>
          </Link>
        </nav>
        <div className="mono space-y-2">
          <p>{site.location}</p>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-block normal-case tracking-normal hover:text-ink"
          >
            github.com/putraledger
          </a>
        </div>
      </div>
    </>
  );
}
