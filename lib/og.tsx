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

/** The hero as a share image: dark band, eyebrow with coral dot, two-line headline. */
export async function heroImage({ eyebrow, lines, footer }: { eyebrow: string; lines: readonly [string, string]; footer: string }) {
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
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, fontWeight: 500, letterSpacing: "0.12em", color: "rgba(250, 247, 242, 0.7)", textTransform: "uppercase" }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: "#E8614D" }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: "97px", letterSpacing: "-0.04em" }}>
          <span style={{ fontWeight: 600, color: "#FFFFFF" }}>{lines[0]}</span>
          <span style={{ fontWeight: 500, color: "#F0907B" }}>{lines[1]}</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#B3A99D" }}>{footer}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined },
  );
}
