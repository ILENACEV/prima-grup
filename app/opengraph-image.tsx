import { ImageResponse } from "next/og";

export const alt = "Прима Груп Свети Николе";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #082317 0%, #0a2e1a 45%, #116634 100%)",
          color: "white",
          padding: "64px",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "36px",
            padding: "48px",
            background: "rgba(255,255,255,0.04)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                fontSize: 26,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#ccebd7",
              }}
            >
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "999px",
                  background: "#d97706",
                }}
              />
              Свети Николе · Македонија
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                maxWidth: "900px",
              }}
            >
              <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1 }}>
                Прима Груп
              </div>
              <div
                style={{
                  fontSize: 36,
                  lineHeight: 1.3,
                  color: "#e7f7ee",
                }}
              >
                Агро суровини, мрежи за балирање, везива, вреќи и семенска роба
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 28,
              color: "#ccebd7",
            }}
          >
            <div style={{ display: "flex", gap: "18px" }}>
              <span>Cotesi</span>
              <span>Novatex</span>
              <span>Tama</span>
            </div>
            <div style={{ color: "#f5d3a2" }}>+389 76 303 050</div>
          </div>
        </div>
      </div>
    )
  );
}
