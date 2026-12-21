import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/site";

/**
 * Text-led OG card (Pixel §9): H1 + price/mockup line on warm paper
 * with teal/orange accents. Hex = spec tokens (ImageResponse cannot
 * read CSS variables). No stock photo, no invented claims.
 */
export const alt = `${BRAND} — One-page website in 48 hours, $49 intro, free mockup first`;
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF7F2",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "10px 26px",
            borderRadius: "999px",
            backgroundColor: "#9A3412",
            color: "#FFFFFF",
            fontSize: "30px",
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          INTRO PRICE — $49
        </div>
        <div
          style={{
            marginTop: "44px",
            maxWidth: "980px",
            textAlign: "center",
            fontSize: "76px",
            lineHeight: 1.1,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "#1C2420",
          }}
        >
          Your one-page website, live in 48 hours.
        </div>
        <div
          style={{
            marginTop: "32px",
            fontSize: "36px",
            fontWeight: 600,
            color: "#0B5A54",
          }}
        >
          $49 intro · Free mockup first · UPI / PayPal
        </div>
        <div
          style={{
            marginTop: "20px",
            fontSize: "30px",
            color: "#47554E",
          }}
        >
          {BRAND}
        </div>
      </div>
    ),
    size,
  );
}
