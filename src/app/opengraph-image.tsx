import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Lukas Ribeiro — Senior Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0a0a0a",
        color: "#f5f5f2",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 26,
          letterSpacing: 6,
          color: "#a8a8a3",
        }}
      >
        LUKAS RIBEIRO — SENIOR SOFTWARE ENGINEER
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 92,
            fontWeight: 600,
            lineHeight: 1.02,
            letterSpacing: -2,
          }}
        >
          Building digital
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 600,
            lineHeight: 1.02,
            letterSpacing: -2,
          }}
        >
          experiences that scale.
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#a8a8a3" }}>
        Frontend-heavy fullstack · React · TypeScript · Next.js · NestJS · AI
      </div>
    </div>,
    size,
  );
}
