"use client";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import RepeatableGalleryRows, { type GalleryRow } from "@/components/admin/RepeatableGalleryRows";
import { AdminFormActions } from "@/components/admin/AdminForm";
import { adminInputClass } from "@/components/admin/admin-styles";
import { saveAchievement } from "@/app/admin/content-actions";

export default function AchievementForm({
  row,
}: {
  row: {
    slug: string;
    title: string;
    description: string;
    image: string | null;
    category: string | null;
    orderNum: number;
    date: Date;
    bodyMarkdown: string;
    gallery: unknown;
    imagePosition: string | null;
    imageObjectPosition: string | null;
    imageFit: string | null;
    imageWidth: number | null;
    imageHeight: number | null;
  };
}) {
  const gallery = (Array.isArray(row.gallery) ? row.gallery : []) as GalleryRow[];
  const dateStr = row.date.toISOString().slice(0, 10);

  return (
    <form action={saveAchievement} className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-bold mono-font">Edit achievement: {row.slug}</h1>
      <input type="hidden" name="slug" value={row.slug} />
      <input name="title" defaultValue={row.title} className={adminInputClass} required />
      <textarea name="description" defaultValue={row.description} className={`${adminInputClass} min-h-[80px]`} />
      <ImageField name="image" label="Hero image" defaultValue={row.image ?? ""} folder="achievements" />
      <input name="category" defaultValue={row.category ?? ""} className={adminInputClass} />
      <input name="date" type="date" defaultValue={dateStr} className={adminInputClass} />
      <input name="orderNum" type="number" defaultValue={row.orderNum} className={adminInputClass} />
      <div className="grid sm:grid-cols-2 gap-2">
        <input name="imagePosition" defaultValue={row.imagePosition ?? ""} className={adminInputClass} placeholder="top/center/bottom" />
        <input name="imageObjectPosition" defaultValue={row.imageObjectPosition ?? ""} className={adminInputClass} />
        <input name="imageFit" defaultValue={row.imageFit ?? ""} className={adminInputClass} />
        <input name="imageWidth" type="number" defaultValue={row.imageWidth ?? ""} className={adminInputClass} placeholder="width" />
        <input name="imageHeight" type="number" defaultValue={row.imageHeight ?? ""} className={adminInputClass} placeholder="height" />
      </div>
      <div>
        <p className="mono-font text-xs text-muted mb-2">Gallery images</p>
        <RepeatableGalleryRows name="galleryJson" initial={gallery} folder="achievements" />
      </div>
      <MarkdownField name="bodyMarkdown" defaultValue={row.bodyMarkdown} />
      <AdminFormActions backHref="/admin/achievements" />
    </form>
  );
}