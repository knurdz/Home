import Link from "next/link";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import AdminImagePreview from "@/components/admin/AdminImagePreview";
import {
  resolveImagePreviewVariant,
  type ImagePreviewVariant,
} from "@/components/admin/image-preview-presets";

export default function AdminItemCard({
  title,
  meta,
  imageSrc,
  imagePreview,
  previewFolder,
  previewFieldName = "image",
  editHref,
  deleteAction,
  deleteFields,
}: {
  title: string;
  meta?: string;
  imageSrc?: string | null;
  imagePreview?: ImagePreviewVariant;
  /** Used with previewFieldName when imagePreview is omitted. */
  previewFolder?: string;
  previewFieldName?: string;
  editHref: string;
  deleteAction: (formData: FormData) => Promise<void>;
  deleteFields: Record<string, string>;
}) {
  const variant =
    imagePreview ??
    (previewFolder
      ? resolveImagePreviewVariant(previewFolder, previewFieldName)
      : "default");

  return (
    <Card className="overflow-hidden py-0">
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start">
        {imageSrc ? (
          <AdminImagePreview src={imageSrc} variant={variant} size="thumb" />
        ) : (
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md border border-border bg-muted/30">
            <span className="mono-font text-[10px] text-muted-foreground">no img</span>
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-1">
          <h2 className="truncate font-semibold text-foreground">{title}</h2>
          {meta && (
            <p className="mono-font truncate text-xs text-muted-foreground">{meta}</p>
          )}
          <div className="flex flex-wrap gap-2 pt-2">
            <Link
              href={editHref}
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Edit
            </Link>
            <ConfirmDelete action={deleteAction} hiddenFields={deleteFields} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}