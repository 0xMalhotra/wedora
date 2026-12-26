/** Cookie that remembers where a visitor was going when Google sign-in took over. */
export const NEXT_COOKIE = "wedora_next";

/** Only paths on this site. Anything else, such as //evil.com, is ignored. */
export function safePath(path?: string | null): string | null {
  return path && /^\/(?![/\\])/.test(path) ? path : null;
}
