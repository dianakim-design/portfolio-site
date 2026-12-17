import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** DM Sans from Google Fonts at build time. Falls back to the default font if offline. */
async function dmSans(weight: 400 | 700): Promise<ArrayBuffer | null> {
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
  const [regular, bold] = await Promise.all([dmSans(400), dmSans(700)]);
  const fonts = [
    ...(regular ? [{ name: "DM Sans", data: regular, weight: 400 as const }] : []),
    ...(bold ? [{ name: "DM Sans", data: bold, weight: 700 as const }] : []),
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1A1815",
          color: "#FAF7F2",
          padding: "72px 80px",
          fontFamily: fonts.length ? "DM Sans" : undefined,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, letterSpacing: 2, color: "#B3A99D", textTransform: "uppercase" }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: "#E8614D" }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>
          <span>{lines[0]}</span>
          <span style={{ color: "#E8614D" }}>{lines[1]}</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#D9D2C7" }}>{footer}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined },
  );
}
