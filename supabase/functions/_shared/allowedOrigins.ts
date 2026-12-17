// Sites that belong to Trail Squad. Used to decide where Stripe may send a
// customer back to, and which sites the image tool may fetch from.
const PROJECT_ID = "2796521d-c812-4744-b56b-2f558a7cf667";

export const DEFAULT_ORIGIN = "https://trailsquad.dk";

const EXACT_ORIGINS = new Set([
  "https://trailsquad.dk",
  "https://www.trailsquad.dk",
  "https://trailsquad.lovable.app",
]);

// Lovable preview addresses of this project only.
const PREVIEW_ORIGIN = new RegExp(
  `^https://([a-z0-9-]+--)?${PROJECT_ID}\\.(lovable\\.app|lovableproject\\.com)$`,
);

export function isAllowedOrigin(origin: string): boolean {
  return EXACT_ORIGINS.has(origin) || PREVIEW_ORIGIN.test(origin);
}

/** The caller's site when it is one of ours, otherwise the main site. */
export function resolveReturnOrigin(req: Request): string {
  for (const header of ["origin", "referer"]) {
    const value = req.headers.get(header);
    if (!value) continue;
    try {
      const origin = new URL(value).origin;
      if (isAllowedOrigin(origin)) return origin;
    } catch {
      // not a URL: ignore
    }
  }
  return DEFAULT_ORIGIN;
}

/** A plain path on our own site, otherwise the fallback. */
export function resolveReturnPath(returnPath: unknown, fallback: string): string {
  return typeof returnPath === "string" && /^\/[A-Za-z0-9_\-/]{0,200}$/.test(returnPath) &&
      !returnPath.startsWith("//")
    ? returnPath
    : fallback;
}
