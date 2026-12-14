import { statusLabel, type StatusKind } from "@/content/types";

const dotColor: Record<StatusKind, string> = {
  live: "var(--gold)",
  repo: "var(--accent)",
  lokal: "var(--muted)",
  arsip: "var(--line-strong)",
};

export function StatusTag({ kind }: { kind: StatusKind }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: dotColor[kind] }}
      />
      {statusLabel[kind]}
    </span>
  );
}
