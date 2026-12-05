import { ImageResponse } from "next/og";

export const alt = "Dhairya Arya | Full-Stack Developer";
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
          justifyContent: "center",
          padding: "80px",
          background: "#020617",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 700 }}>Dhairya Arya</div>
        <div style={{ fontSize: 40, color: "#93c5fd", marginTop: 16 }}>Full-Stack Developer</div>
        <div style={{ fontSize: 28, color: "#94a3b8", marginTop: 40 }}>
          React · Node.js · PHP · MongoDB
        </div>
      </div>
    ),
    size,
  );
}
