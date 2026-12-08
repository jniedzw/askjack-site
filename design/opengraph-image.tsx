import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The real Ask Jack logo, so the picture matches the site.
const logo = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), "public/icon.svg")).toString("base64")}`;

// The source of app/opengraph-image.png, the picture shown when someone shares
// askjack.uk on WhatsApp, Facebook or LinkedIn. It lives outside app/ so it isn't built
// as a page: a static site would serve it without ".png", and some apps then ignore it.
// To change the picture: copy this into app/, run npm run build, copy out/opengraph-image
// to app/opengraph-image.png, and move this file back here.
export const dynamic = "force-static";
export const alt = "Ask Jack: your business admin. Sorted by Jack.";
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
          alignItems: "center",
          justifyContent: "space-between",
          padding: "70px 80px",
          // Navy with an orange glow, like the home page's hero.
          background: "radial-gradient(circle at 85% 15%, #5a2a1c 0%, #0b1224 55%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={64} height={64} alt="" />
            <div style={{ fontSize: 40, fontWeight: 800 }}>Ask Jack</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 44, fontSize: 64, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>
            <span>Your business</span>
            <span>admin.</span>
            <span style={{ color: "#fb923c" }}>Sorted by Jack.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#cbd5e1", lineHeight: 1.4 }}>
            Missed calls, bookings, quotes and invoices. All through WhatsApp, for UK tradespeople.
          </div>
        </div>

        <div
          style={{
            width: 380,
            display: "flex",
            flexDirection: "column",
            borderRadius: 36,
            border: "10px solid #1e293b",
            overflow: "hidden",
            background: "#efeae2",
            color: "#0f172a",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#075e54", color: "white", padding: "22px 20px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={42} height={42} alt="" style={{ borderRadius: 21 }} />
            <div style={{ fontSize: 24, fontWeight: 700 }}>Jack</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "24px 18px 30px", fontSize: 21, lineHeight: 1.35 }}>
            <div style={{ alignSelf: "flex-end", width: 270, background: "#d9fdd3", borderRadius: 14, padding: "12px 16px" }}>
              Quote Mrs Patel bathroom, 3 days, 650 materials
            </div>
            <div style={{ width: 290, background: "white", borderRadius: 14, padding: "12px 16px", display: "flex", flexDirection: "column" }}>
              {/* Jack's real reply (whatsapp.py), shortened to fit. */}
              <span>Quote for Mrs Patel ready to check (Q12): Bathroom,</span>
              <span style={{ fontWeight: 700 }}>£1,497.50</span>
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
