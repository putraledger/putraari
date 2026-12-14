import Image from "next/image";
import type { Media } from "@/content/types";
import { cn } from "@/lib/utils";

type Props = {
  media: Media;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Menampilkan screenshot. Jika tersedia versi terang & gelap,
 * gambar berganti otomatis mengikuti tema situs.
 */
export function ProjectMedia({
  media,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className,
}: Props) {
  const light = media.variants?.light;

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-bg-soft",
        className,
      )}
    >
      <Image
        src={media.variants?.dark ?? media.src}
        alt={media.alt}
        fill
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes={sizes}
        className={cn(
          "object-cover object-top transition-transform duration-700 ease-out",
          light ? "only-dark" : "",
        )}
      />
      {light ? (
        <Image
          src={light}
          alt={media.alt}
          fill
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          sizes={sizes}
          className="only-light object-cover object-top transition-transform duration-700 ease-out"
        />
      ) : null}
    </div>
  );
}
