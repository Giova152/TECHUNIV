import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F172A",
          borderRadius: "40px",
        }}
      >
        <svg viewBox="0 0 64 64" width="136" height="136" fill="none">
          <path
            d="M16 19H48"
            stroke="#38BDF8"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M32 19V37C32 42.5228 36.4772 47 42 47C47.5228 47 50 43.2 50 38V31"
            stroke="#F8FAFC"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M16 31V37C16 42.5228 20.4772 47 26 47"
            stroke="#0284C7"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
