"use client";

import Image, { type ImageProps } from "next/image";

export type StaticImageProps = ImageProps & {
  /** @deprecated Ignored; kept for compatibility with prior image helper props. */
  fallbackWidth?: number;
  /** @deprecated Ignored; kept for compatibility with prior image helper props. */
  fallbackQuality?: number;
};

export default function StaticImage({
  fallbackWidth: _fallbackWidth,
  fallbackQuality: _fallbackQuality,
  ...props
}: StaticImageProps) {
  return <Image {...props} />;
}