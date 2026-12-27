import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";

/** The first few buyers pay this for any design. It ends by itself when the places are gone. */
export const LAUNCH = { price: 1499, places: 5, since: "2026-12-28T00:00:00+05:30" };

export interface Launch {
  price: number;
  left: number;
}

/** Places still open, counted from real paid orders. If they can't be counted, normal prices apply. */
export async function getLaunch(): Promise<Launch> {
  const closed = { price: LAUNCH.price, left: 0 };
  if (!hasAdminKey()) return closed;
  try {
    const { data, error } = await createAdminClient()
      .from("orders")
      .select("id, customer_email")
      .eq("payment_status", "paid")
      .gte("created_at", LAUNCH.since)
      .limit(LAUNCH.places + 50);
    if (error) throw error;
    // The owner's own test orders don't use up a customer's place
    const admin = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();
    const sold = data.filter((o) => o.customer_email?.toLowerCase() !== admin).length;
    return { price: LAUNCH.price, left: Math.max(0, LAUNCH.places - sold) };
  } catch (error) {
    console.error("Launch places could not be counted:", error);
    return closed;
  }
}
