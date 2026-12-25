"use client";

import ImageField from "@/components/admin/ImageField";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createBanner, saveBanner } from "@/app/admin/banners/actions";

export function BannerEditForm({
  slide,
  badgeKeys,
}: {
  slide: {
    id: string;
    title: string;
    description: string;
    image: string;
    badge: string;
    sortOrder: number;
    objectPosition: string | null;
  };
  badgeKeys: string[];
}) {
  return (
    <form action={saveBanner} className="space-y-3">
      <input type="hidden" name="id" value={slide.id} />
      <p className="mono-font text-xs text-green-500">{slide.id}</p>
      <input name="title" defaultValue={slide.title} className={adminInputClass} />
      <textarea name="description" defaultValue={slide.description} className={`${adminInputClass} min-h-[80px]`} />
      <ImageField
        name="image"
        label="Slide image"
        defaultValue={slide.image}
        folder="banners"
        previewObjectPosition={slide.objectPosition ?? "center"}
        required
      />
      <input name="objectPosition" defaultValue={slide.objectPosition ?? ""} placeholder="object-position" className={adminInputClass} />
      <div className="flex gap-3 flex-wrap items-center">
        <select name="badge" defaultValue={slide.badge} className={adminInputClass}>
          {badgeKeys.map((key) => (
            <option key={key} value={key}>
              {key}
            </option>
          ))}
        </select>
        <input name="sortOrder" type="number" defaultValue={slide.sortOrder} className="w-24 rounded border border-border bg-background px-3 py-2 text-sm" />
        <button type="submit" className={adminBtnPrimary}>
          Save
        </button>
      </div>
    </form>
  );
}

export function BannerCreateForm({
  badgeKeys,
  sortOrder,
}: {
  badgeKeys: string[];
  sortOrder: number;
}) {
  return (
    <form action={createBanner} className="rounded-lg border border-dashed border-border p-4 space-y-3 max-w-xl">
      <h2 className="mono-font text-sm font-bold">New banner slide</h2>
      <input name="title" required placeholder="Title" className={adminInputClass} />
      <textarea name="description" placeholder="Description" className={`${adminInputClass} min-h-[80px]`} />
      <ImageField name="image" label="Image" defaultValue="/banner/cover-image.jpg" folder="banners" required />
      <select name="badge" className={adminInputClass}>
        {badgeKeys.map((key) => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>
      <input name="sortOrder" type="number" defaultValue={sortOrder} className="w-24 rounded border border-border bg-background px-3 py-2 text-sm" />
      <button type="submit" className={adminBtnPrimary}>
        Create slide
      </button>
    </form>
  );
}