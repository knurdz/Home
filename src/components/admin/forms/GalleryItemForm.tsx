"use client";

import ImageField from "@/components/admin/ImageField";
import { AdminFormActions } from "@/components/admin/AdminForm";
import { adminInputClass } from "@/components/admin/admin-styles";
import {
  createGalleryItem,
  saveGalleryItem,
} from "@/app/admin/gallery/actions";

export function GalleryItemEditForm({
  item,
}: {
  item: {
    id: string;
    section: string;
    title: string;
    description: string;
    src: string;
    alt: string;
    date: Date;
    category: string;
    tags: string[];
    sortOrder: number;
  };
}) {
  const dateStr = item.date.toISOString().slice(0, 10);
  const tags = item.tags.join(", ");

  return (
    <form action={saveGalleryItem} className="space-y-3">
      <input type="hidden" name="id" value={item.id} />
      <input name="title" defaultValue={item.title} className={adminInputClass} required />
      <select name="section" defaultValue={item.section} className={adminInputClass}>
        <option value="events">events</option>
        <option value="projects">projects</option>
        <option value="team">team</option>
      </select>
      <ImageField name="src" label="Image" defaultValue={item.src} folder="gallery" required />
      <input name="alt" defaultValue={item.alt} className={adminInputClass} />
      <input name="date" type="date" defaultValue={dateStr} className={adminInputClass} />
      <input name="category" defaultValue={item.category} className={adminInputClass} />
      <input name="tags" defaultValue={tags} className={adminInputClass} />
      <input name="sortOrder" type="number" defaultValue={item.sortOrder} className={adminInputClass} />
      <textarea name="description" defaultValue={item.description} className={`${adminInputClass} min-h-[70px]`} />
      <button type="submit" className="rounded bg-foreground text-background px-4 py-2 text-sm mono-font">
        Save
      </button>
    </form>
  );
}

export function GalleryItemCreateForm({ sortOrder }: { sortOrder: number }) {
  return (
    <form action={createGalleryItem} className="space-y-3 max-w-xl">
      <h2 className="mono-font text-sm font-bold">New gallery item</h2>
      <input name="title" required className={adminInputClass} placeholder="Title" />
      <select name="section" defaultValue="events" className={adminInputClass}>
        <option value="events">events</option>
        <option value="projects">projects</option>
        <option value="team">team</option>
      </select>
      <ImageField name="src" label="Image" defaultValue="" folder="gallery" required />
      <input name="alt" className={adminInputClass} placeholder="Alt text" />
      <input name="date" type="date" className={adminInputClass} />
      <input name="category" className={adminInputClass} placeholder="Category" />
      <input name="sortOrder" type="number" defaultValue={sortOrder} className={adminInputClass} />
      <textarea name="description" className={`${adminInputClass} min-h-[70px]`} />
      <AdminFormActions saveLabel="Create" backHref="/admin/gallery" />
    </form>
  );
}