import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#F6F3EF",
          color: "#1D1D1D",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: 72,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 820,
          }}
        >
          <div
            style={{
              color: "#C98B49",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 4,
              marginBottom: 32,
              textTransform: "uppercase",
            }}
          >
            Sorriso e Cuidado
          </div>
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.08,
            }}
          >
            Clínica odontológica premium para transformar seu sorriso.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
