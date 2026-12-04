import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F5",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(37,99,235,0.14), transparent 55%), radial-gradient(circle at 85% 75%, rgba(245,158,11,0.18), transparent 50%)",
          padding: "64px",
          color: "#0B1220",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #2563EB, #F59E0B)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            IU
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            InteractUp Nexus
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Where India&apos;s Youth Speak, Lead &amp; Build Beyond Classrooms.
          </div>
          <div style={{ fontSize: "24px", color: "#475569" }}>
            5,000+ Members · 45+ Premier Colleges · University Immersion · Mind Nutrients ·
            SIGNAL · International Youth Summit
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(15,23,42,0.15)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#B45309",
            fontWeight: 700,
          }}
        >
          <span>Registered National Youth NGO · New Delhi &amp; Pan-India</span>
          <span style={{ color: "#2563EB" }}>interactup.in</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
