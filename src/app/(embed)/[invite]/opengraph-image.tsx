import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatDay } from "@/templates/shared/helpers";

export const dynamic = "force-dynamic";
export const alt = "Wedding invitation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card guests see on WhatsApp before they open the invitation. */
export default async function Image({ params }: { params: Promise<{ invite: string }> }) {
  const { invite } = await params;
  const supabase = createAdminClient();
  const [{ data }, font] = await Promise.all([
    supabase.from("wedding_details").select("bride_name, groom_name, wedding_date, venue_city").eq("url_slug", invite).maybeSingle(),
    readFile(join(process.cwd(), "src/assets/CormorantGaramond-SemiBold.ttf")),
  ]);

  const names = [data?.groom_name || "You are", data?.bride_name || "invited"];
  const longest = Math.max(...names.map((n) => n.length));
  const footer = [formatDay(data?.wedding_date), data?.venue_city].filter(Boolean).join("  |  ");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 28, background: "linear-gradient(160deg, #0A0E1A, #1B2847 60%, #0A0E1A)", fontFamily: "Cormorant" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "2px solid #C9A84C", color: "#FFF8E7" }}>
          <div style={{ fontSize: 36, color: "#E8D48B" }}>{data ? "Wedding Invitation" : "Wedora"}</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontSize: Math.min(136, 1900 / longest), lineHeight: 1.05, margin: "18px 0 26px" }}>
            <span>{names[0]}</span>
            {data && <span style={{ fontSize: 52, color: "#C9A84C" }}>&amp;</span>}
            <span>{names[1]}</span>
          </div>
          {footer && <div style={{ fontSize: 38, color: "#E8D48B" }}>{footer}</div>}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Cormorant", data: font, style: "normal", weight: 600 }] },
  );
}
