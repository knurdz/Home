/** Top-level `public/` folders mirrored under `UPLOAD_DIR` and served at `/uploads/...`. */
export const MEDIA_PUBLIC_PREFIXES = [
  "banner",
  "gallery",
  "events",
  "images",
  "partner-logos",
  "team",
] as const;

export type MediaPublicPrefix = (typeof MEDIA_PUBLIC_PREFIXES)[number];

/** `/banner/foo` → `/uploads/banner/foo`; leaves `/logo/...` and existing `/uploads/...` unchanged. */
export function rewriteMediaPath(path: string | null | undefined): string | null | undefined {
  if (path == null || path === "") return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/uploads/")) return path;
  for (const prefix of MEDIA_PUBLIC_PREFIXES) {
    if (path === `/${prefix}` || path.startsWith(`/${prefix}/`)) {
      return `/uploads${path}`;
    }
  }
  return path;
}

const PATH_JSON_KEYS = new Set([
  "src",
  "image",
  "logo",
  "banner",
  "authorImage",
  "secondaryLogo",
  "logoLight",
  "bannerLight",
]);

export function deepRewriteMediaJson(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(deepRewriteMediaJson);
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (typeof val === "string" && PATH_JSON_KEYS.has(key)) {
        out[key] = rewriteMediaPath(val);
      } else {
        out[key] = deepRewriteMediaJson(val);
      }
    }
    return out;
  }
  return value;
}

/** Rewrite inline paths in markdown/HTML (e.g. `](/events/...)` or `src="/images/..."`). */
export function rewriteMediaPathsInText(text: string | null | undefined): string {
  if (!text) return text ?? "";
  const prefixGroup = MEDIA_PUBLIC_PREFIXES.join("|");
  const re = new RegExp(`\\/(?:${prefixGroup})\\/`, "g");
  return text.replace(re, (match, offset: number, whole: string) => {
    const uploadsPrefix = "/uploads";
    if (
      offset >= uploadsPrefix.length &&
      whole.slice(offset - uploadsPrefix.length, offset) === uploadsPrefix
    ) {
      return match;
    }
    const inner = match.slice(1, -1);
    return `/uploads/${inner}/`;
  });
}