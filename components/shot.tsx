import { closeSync, existsSync, openSync, readSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

/** Real pixel size of a PNG, read from its header, so width and height always match the export. */
function pngSize(path: string) {
  const head = Buffer.alloc(24);
  const fd = openSync(path, "r");
  readSync(fd, head, 0, 24, 0);
  closeSync(fd);
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

/**
 * A screenshot or diagram from public/images. If the file hasn't been exported yet,
 * shows a neutral placeholder with its file name, so it's clear what to export.
 */
export function Shot({
  file,
  alt,
  sizes,
  className = "",
  priority = false,
}: {
  file: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const path = join(process.cwd(), "public/images", file);
  if (!existsSync(path)) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image missing: ${file})`}
        className={`flex min-h-40 w-full items-center justify-center rounded-card border border-dashed border-ink-soft bg-card p-4 text-center text-footnote text-ink-muted ${className}`}
      >
        {file}
      </div>
    );
  }
  return (
    <Image
      src={`/images/${file}`}
      alt={alt}
      {...pngSize(path)}
      sizes={sizes}
      priority={priority}
      className={`h-auto w-full ${className}`}
    />
  );
}
