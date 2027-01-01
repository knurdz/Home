"use client";

import Image, { type ImageProps } from "next/image";
import { rewriteMediaPath } from "@/lib/media-paths";

export type StaticImageProps = ImageProps & {
  /** @deprecated Ignored; kept for compatibility with prior image helper props. */
  fallbackWidth?: number;
  /** @deprecated Ignored; kept for compatibility with prior image helper props. */
  fallbackQuality?: number;
};

export default function StaticImage({
  fallbackWidth: _fallbackWidth,
  fallbackQuality: _fallbackQuality,
  src,
  ...props
}: StaticImageProps) {
  let resolvedSrc = src;
  if (typeof src === "string") {
    const rewritten = rewriteMediaPath(src) ?? src;
    const queryIndex = rewritten.indexOf("?");
    resolvedSrc =
      queryIndex === -1 ? rewritten : rewritten.slice(0, queryIndex);
  }
  return <Image src={resolvedSrc} {...props} />;
}