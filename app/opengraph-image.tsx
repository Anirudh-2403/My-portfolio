import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · ${profile.descriptor.join(" · ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const [first, ...rest] = profile.name.toUpperCase().split(" ");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0b0c",
          color: "#f1f4f2",
          border: "2px solid rgba(194,245,66,0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#a0a9a5" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#c2f542" }} />
          ANIRUDH.OS
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>{first}</div>
          <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1, letterSpacing: -2, color: "#a0a9a5" }}>
            {rest.join(" ")}
          </div>
          <div style={{ marginTop: 36, fontSize: 36, color: "#c2f542" }}>{profile.descriptor.join("  ·  ")}</div>
        </div>
      </div>
    ),
    size,
  );
}
