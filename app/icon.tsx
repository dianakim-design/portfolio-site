import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Warm ink tile with the coral dot from the eyebrows. Shapes only, no font needed.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1A1815", borderRadius: 14 }}>
        <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#E8614D" }} />
      </div>
    ),
    size,
  );
}
