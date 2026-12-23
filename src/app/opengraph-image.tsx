import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sithija Kalhara, full-stack developer and founder of Eyerone";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  const font = await fetch(new URL("../fonts/anek-bold.ttf", import.meta.url)).then((r) => r.arrayBuffer());
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", fontFamily: "Anek", position: "relative", background: "linear-gradient(180deg, #3d3d80 0%, #db7375 46%, #ffb36b 64%, #1c1f45 64%, #131a3a 100%)" }}>
        <div style={{ position: "absolute", left: 890, top: 296, width: 150, height: 107, overflow: "hidden", display: "flex" }}>
          <div style={{ width: 150, height: 150, borderRadius: 75, background: "#ffe0b0" }} />
        </div>
        <div style={{ position: "absolute", left: 64, top: 276, fontSize: 158, letterSpacing: -4, lineHeight: 1, color: "#0f1c3c" }}>Sithija Kalhara</div>
        <div style={{ position: "absolute", left: 72, top: 466, fontSize: 40, lineHeight: 1.25, color: "#ffffff", display: "flex", flexDirection: "column" }}>
          <span>Full-stack developer and founder of Eyerone</span>
          <span style={{ color: "#c3cbe6" }}>sithijakalhara.com</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anek", data: font, weight: 700 }] }
  );
}
