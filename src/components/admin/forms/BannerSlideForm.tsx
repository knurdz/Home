"use client";

import ImageField from "@/components/admin/ImageField";
import { AdminField } from "@/components/admin/AdminForm";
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
  const p = slide.id;

  return (
    <form action={saveBanner} className="space-y-3">
      <input type="hidden" name="id" value={slide.id} />
      <p className="mono-font text-xs text-green-500">{slide.id}</p>
      <AdminField label="Title" htmlFor={`${p}-title`}>
        <input id={`${p}-title`} name="title" defaultValue={slide.title} className={adminInputClass} />
      </AdminField>
      <AdminField label="Description" htmlFor={`${p}-description`}>
        <textarea
          id={`${p}-description`}
          name="description"
          defaultValue={slide.description}
          className={`${adminInputClass} min-h-[80px]`}
        />
      </AdminField>
      <ImageField
        name="image"
        label="Slide image"
        defaultValue={slide.image}
        folder="banners"
        previewObjectPosition={slide.objectPosition ?? "center"}
        required
      />
      <AdminField label="Object position" htmlFor={`${p}-objectPosition`}>
        <input
          id={`${p}-objectPosition`}
          name="objectPosition"
          defaultValue={slide.objectPosition ?? ""}
          placeholder="object-position"
          className={adminInputClass}
        />
      </AdminField>
      <div className="flex gap-3 flex-wrap items-end">
        <AdminField label="Badge" htmlFor={`${p}-badge`} className="space-y-1 flex-1 min-w-[8rem]">
          <select id={`${p}-badge`} name="badge" defaultValue={slide.badge} className={adminInputClass}>
            {badgeKeys.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </AdminField>
        <AdminField label="Sort order" htmlFor={`${p}-sortOrder`} className="space-y-1">
          <input
            id={`${p}-sortOrder`}
            name="sortOrder"
            type="number"
            defaultValue={slide.sortOrder}
            className="w-24 rounded border border-border bg-background px-3 py-2 text-sm"
          />
        </AdminField>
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
      <AdminField label="Title" htmlFor="banner-create-title">
        <input id="banner-create-title" name="title" required className={adminInputClass} placeholder="Title" />
      </AdminField>
      <AdminField label="Description" htmlFor="banner-create-description">
        <textarea
          id="banner-create-description"
          name="description"
          placeholder="Description"
          className={`${adminInputClass} min-h-[80px]`}
        />
      </AdminField>
      <ImageField name="image" label="Image" defaultValue="/banner/cover-image.jpg" folder="banners" required />
      <AdminField label="Badge" htmlFor="banner-create-badge">
        <select id="banner-create-badge" name="badge" className={adminInputClass}>
          {badgeKeys.map((key) => (
            <option key={key} value={key}>
              {key}
            </option>
          ))}
        </select>
      </AdminField>
      <AdminField label="Sort order" htmlFor="banner-create-sortOrder">
        <input
          id="banner-create-sortOrder"
          name="sortOrder"
          type="number"
          defaultValue={sortOrder}
          className="w-24 rounded border border-border bg-background px-3 py-2 text-sm"
        />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Create slide
      </button>
    </form>
  );
}