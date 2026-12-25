import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { BannerCreatePanel } from "@/components/admin/quick-create";
import AdminItemCard from "@/components/admin/AdminItemCard";
import { deleteBanner } from "@/app/admin/banners/actions";

export default async function AdminBannersPage() {
  const slides = await prisma.bannerSlide.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <AdminPageHeader
        title="Home banners"
        description="Carousel on home and about pages."
        actions={<BannerCreatePanel sortOrder={slides.length} />}
      />
      <div className="grid gap-4">
        {slides.map((slide) => (
          <AdminItemCard
            key={slide.id}
            title={slide.title}
            meta={`${slide.id} · ${slide.badge}`}
            imageSrc={slide.image}
            previewFolder="banners"
            previewFieldName="image"
            editHref={`/admin/banners/${slide.id}`}
            deleteAction={deleteBanner}
            deleteFields={{ id: slide.id }}
          />
        ))}
      </div>
    </div>
  );
}