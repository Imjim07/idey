import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Idey. Know who came in, when, and what they did.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const font = await readFile(join(process.cwd(), "src/fonts/OpenRunde-600-og.woff"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#181925",
          background: "linear-gradient(90deg, #c9dcff 0%, #efeefe 60%, #c6c3fb 100%)",
          fontFamily: "OpenRunde",
        }}
      >
        <div style={{ display: "flex", fontSize: 56, letterSpacing: "-0.045em" }}>idey</div>
        <div style={{ display: "flex", fontSize: 88, lineHeight: 1.08, letterSpacing: "-0.045em", maxWidth: 980 }}>
          Know who came in, when, and what they did.
        </div>
        <div style={{ display: "flex", fontSize: 32 }}>For schools, estates and facilities in Lagos</div>
      </div>
    ),
    { ...size, fonts: [{ name: "OpenRunde", data: font, weight: 600 }] },
  );
}
