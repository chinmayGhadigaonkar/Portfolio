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
          backgroundColor: "#F2EFE8",
          color: "#171614",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
          borderTop: "8px solid #1A48B8",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#635F56",
            fontFamily: "sans-serif",
            borderBottom: "1px solid #D2CCC0",
            paddingBottom: 20,
          }}
        >
          <div style={{ color: "#171614", fontWeight: 600 }}>
            Chinmay Ghadigaonkar
          </div>
          <div>Full Stack Developer · Mumbai, India</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 500,
              lineHeight: 1.02,
              letterSpacing: -2.5,
              color: "#171614",
            }}
          >
            Software that holds up in production.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#47443D",
              maxWidth: 880,
              lineHeight: 1.4,
              fontFamily: "sans-serif",
            }}
          >
            Offline compliance tools, Redis-backed ERPs, and real-time
            collaboration systems built with Next.js, TypeScript, and PostgreSQL.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 19,
            color: "#1A48B8",
            borderTop: "1px solid #D2CCC0",
            paddingTop: 24,
            fontFamily: "sans-serif",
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
