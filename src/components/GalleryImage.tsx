"use client";

import StaticImage from "@/components/StaticImage";

type GalleryImageProps = {
  src: string;
  alt: string;
  index: number;
  isLoading: boolean;
  onLoaded: () => void;
  className?: string;
  style?: React.CSSProperties;
};

export default function GalleryImage({
  src,
  alt,
  index,
  isLoading,
  onLoaded,
  className = "",
  style,
}: GalleryImageProps) {
  return (
    <StaticImage
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
      quality={85}
      loading={index < 4 ? "eager" : "lazy"}
      priority={index < 2}
      className={className}
      style={style}
      onLoad={onLoaded}
      onError={() => {
        onLoaded();
      }}
      fallbackWidth={720}
    />
  );
}