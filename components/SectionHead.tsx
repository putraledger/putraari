import Link from "next/link";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  className?: string;
};

export function SectionHead({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: Props) {
  return (
    <Reveal>
      <div className={cn("hair", className)} />
      <div className="flex flex-col gap-6 pb-10 pt-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <span className="mono flex items-center gap-2">
            <span className="text-accent">{index}</span>
            <span className="h-px w-6 bg-line-strong" />
            {eyebrow}
          </span>
          <h2 className="display mt-4 text-[clamp(1.9rem,3.8vw,3.1rem)]">
            {title}
          </h2>
        </div>
        <div className="flex max-w-sm flex-col gap-4 sm:items-end sm:text-right">
          {description ? (
            <p className="text-[13.5px] leading-relaxed text-muted">
              {description}
            </p>
          ) : null}
          {action ? (
            <Link prefetch={false}
              href={action.href}
              className="group inline-flex items-center gap-2 text-[12.5px] text-ink"
            >
              <span className="underline-slide">{action.label}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
