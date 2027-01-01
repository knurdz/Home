"use client";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import RepeatableGalleryRows, { type GalleryRow } from "@/components/admin/RepeatableGalleryRows";
import { AdminField, AdminFormActions } from "@/components/admin/AdminForm";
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
  const p = row.slug;

  return (
    <form action={saveAchievement} className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-bold mono-font">Edit achievement: {row.slug}</h1>
      <input type="hidden" name="slug" value={row.slug} />
      <AdminField label="Title" htmlFor={`${p}-title`}>
        <input id={`${p}-title`} name="title" defaultValue={row.title} className={adminInputClass} required />
      </AdminField>
      <AdminField label="Description" htmlFor={`${p}-description`}>
        <textarea
          id={`${p}-description`}
          name="description"
          defaultValue={row.description}
          className={`${adminInputClass} min-h-[80px]`}
        />
      </AdminField>
      <ImageField name="image" label="Hero image" defaultValue={row.image ?? ""} folder="achievements" />
      <AdminField label="Category" htmlFor={`${p}-category`}>
        <input id={`${p}-category`} name="category" defaultValue={row.category ?? ""} className={adminInputClass} />
      </AdminField>
      <AdminField label="Date" htmlFor={`${p}-date`}>
        <input id={`${p}-date`} name="date" type="date" defaultValue={dateStr} className={adminInputClass} />
      </AdminField>
      <AdminField label="Order" htmlFor={`${p}-orderNum`}>
        <input
          id={`${p}-orderNum`}
          name="orderNum"
          type="number"
          defaultValue={row.orderNum}
          className={adminInputClass}
        />
      </AdminField>
      <div className="grid sm:grid-cols-2 gap-2">
        <AdminField label="Image position" htmlFor={`${p}-imagePosition`}>
          <input
            id={`${p}-imagePosition`}
            name="imagePosition"
            defaultValue={row.imagePosition ?? ""}
            className={adminInputClass}
            placeholder="top/center/bottom"
          />
        </AdminField>
        <AdminField label="Object position" htmlFor={`${p}-imageObjectPosition`}>
          <input
            id={`${p}-imageObjectPosition`}
            name="imageObjectPosition"
            defaultValue={row.imageObjectPosition ?? ""}
            className={adminInputClass}
          />
        </AdminField>
        <AdminField label="Image fit" htmlFor={`${p}-imageFit`}>
          <input id={`${p}-imageFit`} name="imageFit" defaultValue={row.imageFit ?? ""} className={adminInputClass} />
        </AdminField>
        <AdminField label="Width" htmlFor={`${p}-imageWidth`}>
          <input
            id={`${p}-imageWidth`}
            name="imageWidth"
            type="number"
            defaultValue={row.imageWidth ?? ""}
            className={adminInputClass}
            placeholder="width"
          />
        </AdminField>
        <AdminField label="Height" htmlFor={`${p}-imageHeight`}>
          <input
            id={`${p}-imageHeight`}
            name="imageHeight"
            type="number"
            defaultValue={row.imageHeight ?? ""}
            className={adminInputClass}
            placeholder="height"
          />
        </AdminField>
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