import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

/**
 * A screenshot or diagram from public/images. If the file hasn't been exported yet,
 * shows a neutral placeholder with its file name, so it's clear what to export.
 */
export function Shot({
  file,
  alt,
  width,
  height,
  sizes,
  className = "",
  priority = false,
}: {
  file: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  if (!existsSync(join(process.cwd(), "public/images", file))) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image missing: ${file})`}
        style={{ aspectRatio: `${width} / ${height}` }}
        className={`flex w-full items-center justify-center rounded-card border border-dashed border-ink-soft bg-card p-4 text-center text-footnote text-ink-muted ${className}`}
      >
        {file}
      </div>
    );
  }
  return (
    <Image
      src={`/images/${file}`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={`h-auto w-full ${className}`}
    />
  );
}
