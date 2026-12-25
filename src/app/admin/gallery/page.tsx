import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { GalleryCreatePanel } from "@/components/admin/quick-create";
import AdminItemCard from "@/components/admin/AdminItemCard";
import { deleteGalleryItem } from "@/app/admin/gallery/actions";

export default async function AdminGalleryPage() {
  const items = await prisma.galleryItem.findMany({
    orderBy: [{ date: "desc" }, { sortOrder: "asc" }],
  });

  return (
    <div>
      <AdminPageHeader
        title="Community gallery"
        description={`${items.length} items · about page gallery`}
        actions={<GalleryCreatePanel sortOrder={items.length} />}
      />
      <div className="grid gap-4">
        {items.map((item) => (
          <AdminItemCard
            key={item.id}
            title={item.title}
            meta={`${item.section} · ${item.date.toISOString().slice(0, 10)}`}
            imageSrc={item.src}
            previewFolder="gallery"
            previewFieldName="src"
            editHref={`/admin/gallery/${item.id}`}
            deleteAction={deleteGalleryItem}
            deleteFields={{ id: item.id }}
          />
        ))}
      </div>
    </div>
  );
}