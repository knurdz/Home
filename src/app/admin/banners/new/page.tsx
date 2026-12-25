import { badgeConfig } from "@/data/banners";
import { prisma } from "@/lib/prisma";
import { BannerCreateForm } from "@/components/admin/forms/BannerSlideForm";

export default async function NewBannerPage() {
  const count = await prisma.bannerSlide.count();
  return (
    <div>
      <h1 className="text-2xl font-bold mono-font mb-6">New banner</h1>
      <BannerCreateForm badgeKeys={Object.keys(badgeConfig)} sortOrder={count} />
    </div>
  );
}