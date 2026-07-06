import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F0F0F",
          borderRadius: "50%",
          border: "2px solid #D4AF37",
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#D4AF37",
          }}
        >
          G
        </span>
      </div>
    ),
    { ...size },
  );
}
