import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { GalleryItemEditForm } from "@/components/admin/forms/GalleryItemForm";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { deleteGalleryItem } from "@/app/admin/gallery/actions";

export default async function EditGalleryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.galleryItem.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div className="space-y-6 max-w-xl">
      <h1 className="text-2xl font-bold mono-font">Edit gallery item</h1>
      <div className="rounded-lg border border-border bg-card p-4">
        <GalleryItemEditForm
          item={{
            ...item,
            tags: (item.tags as string[]) ?? [],
          }}
        />
      </div>
      <ConfirmDelete action={deleteGalleryItem} hiddenFields={{ id }} />
      <a href="/admin/gallery" className="text-sm text-muted mono-font hover:text-foreground">
        ← Back to list
      </a>
    </div>
  );
}