import { prisma } from "@/lib/prisma";
import { GalleryItemCreateForm } from "@/components/admin/forms/GalleryItemForm";

export default async function NewGalleryItemPage() {
  const count = await prisma.galleryItem.count();
  return (
    <div>
      <h1 className="text-2xl font-bold mono-font mb-6">New gallery item</h1>
      <GalleryItemCreateForm sortOrder={count} />
    </div>
  );
}