import { ImageResponse } from "next/og";

export const alt =
  "Brandmingo - Best Digital Marketing Agency in Noida | SEO, Google Ads & Websites";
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
          padding: "64px",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 65%, #fc7511 140%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(252,117,17,0.18)",
              border: "2px solid #fc7511",
              color: "#ffb074",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            SECTOR 62, NOIDA &bull; DELHI NCR
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 24,
              fontWeight: 700,
              color: "#facc15",
            }}
          >
            5.0 / 5 Google Rated (36 Reviews)
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1,
            }}
          >
            <span>Digital Marketing Agency</span>
            <span style={{ color: "#fc7511" }}>in Noida &amp; Nearby</span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#cbd5e1",
              fontWeight: 500,
            }}
          >
            SEO &bull; Local Google Maps &bull; Google Ads &bull; Websites &bull;
            Lead Generation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: 24,
            color: "#e2e8f0",
          }}
        >
          <div style={{ fontWeight: 700, color: "#ffffff" }}>
            digitalmarketingnearby.com
          </div>
          <div style={{ color: "#ffb074", fontWeight: 700 }}>
            Brandmingo Media Pvt. Ltd. &bull; +91 99906 13140
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
