import { cn } from "@/lib/utils";
import {
  imagePreviewPresets,
  type ImagePreviewSize,
  type ImagePreviewVariant,
} from "@/components/admin/image-preview-presets";

export default function AdminImagePreview({
  src,
  variant = "default",
  size = "field",
  objectPosition = "center",
  objectFit,
  className,
  alt = "",
}: {
  src: string;
  variant?: ImagePreviewVariant;
  size?: ImagePreviewSize;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
  className?: string;
  alt?: string;
}) {
  const preset = imagePreviewPresets[variant];
  const fit = objectFit ?? preset.defaultObjectFit;
  const containerClass =
    size === "thumb" ? preset.thumbContainer : preset.container;

  return (
    <div className={cn(containerClass, className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={cn(
          preset.img,
          fit === "contain" ? "object-contain" : "object-cover",
        )}
        style={{
          objectPosition: objectPosition || "center",
        }}
      />
    </div>
  );
}