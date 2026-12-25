/** Absolute URL for Open Graph / metadata (local paths under public/). */
export function resolveAssetUrlForMetadata(
  localPath: string,
  siteBase: string,
): string {
  if (localPath.startsWith("http://") || localPath.startsWith("https://")) {
    return localPath;
  }
  const path = localPath.startsWith("/") ? localPath : `/${localPath}`;
  return `${siteBase.replace(/\/$/, "")}${path}`;
}