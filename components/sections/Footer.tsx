import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line no-print">
      <div className="wrap flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center border border-line-strong text-[12px] font-semibold">
            {site.initials}
          </span>
          <div>
            <p className="text-[12.5px] font-medium">{site.displayName}</p>
            <p className="mono mt-0.5 text-[8.5px]">
              {site.role} · {site.location}
            </p>
          </div>
        </div>

        <div className="mono flex flex-wrap items-center gap-x-6 gap-y-2 text-[8.5px]">
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={site.links.youtube}
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-ink"
          >
            YouTube
          </a>
          <Link prefetch={false} href="/projects/" className="transition-colors hover:text-ink">
            Project
          </Link>
          <Link prefetch={false} href="/cv/" className="transition-colors hover:text-ink">
            CV
          </Link>
          <span className="text-muted">
            © {new Date().getFullYear()} — dibuat sendiri
          </span>
        </div>
      </div>
    </footer>
  );
}
