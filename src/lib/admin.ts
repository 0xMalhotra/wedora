/**
 * The admin is whoever owns NEXT_PUBLIC_ADMIN_EMAIL. There is no default on
 * purpose: a well-known fallback address could be registered by anyone.
 */
export function isAdminEmail(email?: string | null) {
  const admin = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();
  return Boolean(admin && email && email.trim().toLowerCase() === admin);
}
