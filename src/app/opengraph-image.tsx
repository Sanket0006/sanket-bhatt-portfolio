import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          color: "#0F1B2D",
          padding: "80px 96px",
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: "-0.02em" }}>{site.name}</div>
        <div style={{ fontSize: 34, lineHeight: 1.35, maxWidth: 940, color: "#0F1B2D" }}>
          Computer Science, University of Windsor. Teaching assistant for the
          first-year programming course. Leading the International Student
          Centre&apos;s homepage navigation redesign.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, color: "#4B5567" }}>
          <div style={{ width: 18, height: 18, background: "#FF4F00" }} />
          {site.availability}
        </div>
      </div>
    ),
    size,
  );
}
