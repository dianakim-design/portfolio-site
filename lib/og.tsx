import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** DM Sans from Google Fonts at build time. Falls back to the default font if offline. */
async function dmSans(weight: 400 | 500 | 600): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=DM+Sans:wght@${weight}&display=swap`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; og-image)" },
    }).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

/** The hero as a share image: dark band, three-line headline, name. */
export async function heroImage({ lines, footer }: { lines: readonly string[]; footer: string }) {
  // Same weights as the site (TYPE_SPEC): 400, 500, 600. No 700.
  const weights = [400, 500, 600] as const;
  const data = await Promise.all(weights.map(dmSans));
  const fonts = weights.flatMap((weight, i) => (data[i] ? [{ name: "DM Sans", data: data[i], weight }] : []));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0F0E0C",
          color: "#FAF7F2",
          padding: "72px 80px",
          fontFamily: fonts.length ? "DM Sans" : undefined,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: "97px", letterSpacing: "-0.04em" }}>
          {lines.map((line, i) => (
            <span
              key={line}
              style={i === lines.length - 1 ? { fontWeight: 500, color: "#F0907B" } : { fontWeight: 600, color: "#FFFFFF" }}
            >
              {line}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#B3A99D" }}>{footer}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined },
  );
}
