import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/* A route named og.png, so GitHub Pages serves it as image/png. */
export const dynamic = "force-static";
/* Colors mirror the tokens in globals.css (not readable from here). */
const canvas = "#070708";
const ink = "#f5f5f2";
const muted = "#a8a8a3";
const accent = "#f97316";

export async function GET() {
  const photo = await readFile(join(process.cwd(), "public/lukas-ribeiro.jpg"), "base64");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: canvas,
        color: ink,
        padding: "0 80px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 32, fontWeight: 600 }}>
          Lukas Ribeiro<span style={{ color: accent }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 48,
            fontSize: 76,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          <span>Building digital</span>
          <span>experiences</span>
          <span style={{ color: accent }}>that scale.</span>
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 28, color: muted }}>
          Senior Software Engineer · Frontend & AI
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse */}
      <img
        src={`data:image/jpeg;base64,${photo}`}
        alt=""
        width={400}
        height={400}
        style={{ borderRadius: 32 }}
      />
    </div>,
    { width: 1200, height: 630 },
  );
}
