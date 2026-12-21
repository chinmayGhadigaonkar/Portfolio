import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Chinmay Ghadigaonkar — Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          borderTop: "6px solid #2DD4BF",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#9A9AA6",
          }}
        >
          <div style={{ color: "#2DD4BF", fontWeight: 700 }}>
            &lt;/&gt; chinmay.dev
          </div>
          <div>Mumbai, India</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -3,
              color: "#FAFAFA",
            }}
          >
            Chinmay Ghadigaonkar
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#C4C4CC",
              maxWidth: 900,
              lineHeight: 1.38,
            }}
          >
            Full Stack Developer engineering scalable Next.js apps, real-time
            Socket.IO backends, Redis-cached ERPs, and offline-first systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 20,
            color: "#2DD4BF",
            borderTop: "1px solid #26262C",
            paddingTop: 26,
          }}
        >
          <span>Next.js</span>
          <span>TypeScript</span>
          <span>PostgreSQL</span>
          <span>Redis</span>
          <span>Socket.IO</span>
          <span>BullMQ</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
