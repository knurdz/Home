"use client";

import ImageField from "@/components/admin/ImageField";
import { AdminField, AdminFormActions } from "@/components/admin/AdminForm";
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
  const p = item.id;

  return (
    <form action={saveGalleryItem} className="space-y-3">
      <input type="hidden" name="id" value={item.id} />
      <AdminField label="Title" htmlFor={`${p}-title`}>
        <input id={`${p}-title`} name="title" defaultValue={item.title} className={adminInputClass} required />
      </AdminField>
      <AdminField label="Section" htmlFor={`${p}-section`}>
        <select id={`${p}-section`} name="section" defaultValue={item.section} className={adminInputClass}>
          <option value="events">events</option>
          <option value="projects">projects</option>
          <option value="team">team</option>
        </select>
      </AdminField>
      <ImageField name="src" label="Image" defaultValue={item.src} folder="gallery" required />
      <AdminField label="Alt text" htmlFor={`${p}-alt`}>
        <input id={`${p}-alt`} name="alt" defaultValue={item.alt} className={adminInputClass} />
      </AdminField>
      <AdminField label="Date" htmlFor={`${p}-date`}>
        <input id={`${p}-date`} name="date" type="date" defaultValue={dateStr} className={adminInputClass} />
      </AdminField>
      <AdminField label="Category" htmlFor={`${p}-category`}>
        <input id={`${p}-category`} name="category" defaultValue={item.category} className={adminInputClass} />
      </AdminField>
      <AdminField label="Tags" htmlFor={`${p}-tags`}>
        <input id={`${p}-tags`} name="tags" defaultValue={tags} className={adminInputClass} />
      </AdminField>
      <AdminField label="Sort order" htmlFor={`${p}-sortOrder`}>
        <input
          id={`${p}-sortOrder`}
          name="sortOrder"
          type="number"
          defaultValue={item.sortOrder}
          className={adminInputClass}
        />
      </AdminField>
      <AdminField label="Description" htmlFor={`${p}-description`}>
        <textarea
          id={`${p}-description`}
          name="description"
          defaultValue={item.description}
          className={`${adminInputClass} min-h-[70px]`}
        />
      </AdminField>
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
      <AdminField label="Title" htmlFor="gallery-create-title">
        <input id="gallery-create-title" name="title" required className={adminInputClass} placeholder="Title" />
      </AdminField>
      <AdminField label="Section" htmlFor="gallery-create-section">
        <select id="gallery-create-section" name="section" defaultValue="events" className={adminInputClass}>
          <option value="events">events</option>
          <option value="projects">projects</option>
          <option value="team">team</option>
        </select>
      </AdminField>
      <ImageField name="src" label="Image" defaultValue="" folder="gallery" required />
      <AdminField label="Alt text" htmlFor="gallery-create-alt">
        <input id="gallery-create-alt" name="alt" className={adminInputClass} placeholder="Alt text" />
      </AdminField>
      <AdminField label="Date" htmlFor="gallery-create-date">
        <input id="gallery-create-date" name="date" type="date" className={adminInputClass} />
      </AdminField>
      <AdminField label="Category" htmlFor="gallery-create-category">
        <input id="gallery-create-category" name="category" className={adminInputClass} placeholder="Category" />
      </AdminField>
      <AdminField label="Sort order" htmlFor="gallery-create-sortOrder">
        <input
          id="gallery-create-sortOrder"
          name="sortOrder"
          type="number"
          defaultValue={sortOrder}
          className={adminInputClass}
        />
      </AdminField>
      <AdminField label="Description" htmlFor="gallery-create-description">
        <textarea id="gallery-create-description" name="description" className={`${adminInputClass} min-h-[70px]`} />
      </AdminField>
      <AdminFormActions saveLabel="Create" backHref="/admin/gallery" />
    </form>
  );
}