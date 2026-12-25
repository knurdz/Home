import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { badgeConfig } from "@/data/banners";
import { BannerEditForm } from "@/components/admin/forms/BannerSlideForm";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { deleteBanner } from "@/app/admin/banners/actions";

export default async function EditBannerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const slide = await prisma.bannerSlide.findUnique({ where: { id } });
  if (!slide) notFound();

  return (
    <div className="space-y-6 max-w-xl">
      <h1 className="text-2xl font-bold mono-font">Edit banner</h1>
      <div className="rounded-lg border border-border bg-card p-4">
        <BannerEditForm slide={slide} badgeKeys={Object.keys(badgeConfig)} />
      </div>
      <ConfirmDelete action={deleteBanner} hiddenFields={{ id }} />
      <a href="/admin/banners" className="text-sm text-muted mono-font hover:text-foreground">
        ← Back to list
      </a>
    </div>
  );
}