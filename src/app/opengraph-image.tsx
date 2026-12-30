import { ImageResponse } from "next/og";

export const alt = "TECHUNIV — Services Informatiques, R&D & Apprentissage en Ligne";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0F172A 0%, #0B1120 60%, #082F49 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <svg viewBox="0 0 64 64" width="68" height="68" fill="none">
            <rect width="64" height="64" rx="16" fill="#1E293B" />
            <path d="M16 19H48" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
            <path d="M32 19V37C32 42.5228 36.4772 47 42 47C47.5228 47 50 43.2 50 38V31" stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" />
            <path d="M16 31V37C16 42.5228 20.4772 47 26 47" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", fontSize: "40px", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span>TECH</span>
            <span style={{ color: "#38BDF8" }}>UNIV</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
          <div style={{ fontSize: "54px", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
            Services Informatiques, Recherche &amp; Développement et Formations
          </div>
          <div style={{ fontSize: "24px", color: "#94A3B8", lineHeight: 1.45 }}>
            Transformation digitale, solutions web sur mesure et parcours E-learning présentiel, en ligne ou hybrides.
          </div>
        </div>

        <div style={{ display: "flex", gap: "36px", fontSize: "20px", color: "#38BDF8", fontWeight: 600 }}>
          <span>Développement &amp; Conseil</span>
          <span>·</span>
          <span>Laboratoire R&amp;D</span>
          <span>·</span>
          <span>E-learning Hybride</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
