import { archive } from "@/content/projects";

export function ArchiveList() {
  return (
    <div className="mt-16">
      <div className="hair" />
      <div className="flex flex-col gap-4 pb-6 pt-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="mono flex items-center gap-2">
            <span className="text-accent">Arsip</span>
            <span className="h-px w-6 bg-line-strong" />
            {archive.length} project
          </span>
          <h2 className="display mt-3 text-[clamp(1.6rem,3vw,2.2rem)]">
            Yang tetap saya simpan.
          </h2>
        </div>
        <p className="max-w-sm text-[12px] leading-relaxed text-muted sm:text-right">
          Tanpa studi kasus. Sebagian latihan, sebagian butuh lingkungan lokal,
          dan satu deployment-nya sudah tidak aktif.
        </p>
      </div>

      <ul className="border-t border-line">
        {archive.map((item) => (
          <li key={item.title}>
            <div className="group grid grid-cols-[1fr_auto] items-start gap-4 border-b border-line py-4 transition-colors hover:bg-ink/[0.02] sm:grid-cols-[1.1fr_2fr_auto] sm:px-2">
              <div>
                <span className="text-[13.5px] tracking-tight">
                  {item.title}
                </span>
                <span className="mono ml-2 text-[8.5px]">{item.year}</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[12px] leading-relaxed text-muted">
                  {item.note}
                </p>
                <p className="mono mt-1.5 text-[8.5px]">{item.stack}</p>
              </div>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Buka repositori ${item.title}`}
                  className="text-[15px] text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                >
                  ↗
                </a>
              ) : (
                <span className="mono text-[8.5px] text-muted">lokal</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
