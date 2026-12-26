import { createClient } from "@supabase/supabase-js";

export const hasAdminKey = () => Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

/**
 * Server-only client that bypasses Row Level Security. Customers can only read
 * their own rows, so every write goes through this after the server has checked
 * who is asking. Never import it into a client component.
 */
export function createAdminClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
