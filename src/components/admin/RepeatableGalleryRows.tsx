"use client";

import { useState } from "react";
import ImageField from "@/components/admin/ImageField";
import { AdminField } from "@/components/admin/AdminForm";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";

export type GalleryRow = {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  date: string;
  category: string;
};

export default function RepeatableGalleryRows({
  name,
  initial,
  folder = "gallery",
}: {
  name: string;
  initial: GalleryRow[];
  folder?: string;
}) {
  const [rows, setRows] = useState<GalleryRow[]>(initial);

  function update(index: number, patch: Partial<GalleryRow>) {
    setRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );
  }

  function addRow() {
    setRows((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        title: "",
        description: "",
        src: "",
        alt: "",
        date: new Date().toISOString().slice(0, 10),
        category: "",
      },
    ]);
  }

  function remove(index: number) {
    setRows((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-4">
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      {rows.map((row, index) => (
        <div key={`${row.id}-${index}`} className="rounded border border-border p-3 space-y-2">
          <div className="flex justify-between items-center">
            <span className="mono-font text-xs text-muted">Item {index + 1}</span>
            <button
              type="button"
              className="text-xs text-red-400"
              onClick={() => remove(index)}
            >
              Remove
            </button>
          </div>
          <AdminField label="ID" htmlFor={`gallery-${index}-id`}>
            <input
              id={`gallery-${index}-id`}
              className={adminInputClass}
              placeholder="id"
              value={row.id}
              onChange={(e) => update(index, { id: e.target.value })}
            />
          </AdminField>
          <AdminField label="Title" htmlFor={`gallery-${index}-title`}>
            <input
              id={`gallery-${index}-title`}
              className={adminInputClass}
              placeholder="title"
              value={row.title}
              onChange={(e) => update(index, { title: e.target.value })}
            />
          </AdminField>
          <ImageField
            name={`gallery-img-${index}`}
            label="Image"
            defaultValue={row.src}
            folder={folder}
            previewVariant="gallery-square"
            suppressName
            onPathChange={(src) => update(index, { src })}
          />
          <AdminField label="Alt text" htmlFor={`gallery-${index}-alt`}>
            <input
              id={`gallery-${index}-alt`}
              className={adminInputClass}
              placeholder="alt"
              value={row.alt}
              onChange={(e) => update(index, { alt: e.target.value })}
            />
          </AdminField>
          <AdminField label="Date" htmlFor={`gallery-${index}-date`}>
            <input
              id={`gallery-${index}-date`}
              type="date"
              className={adminInputClass}
              value={row.date}
              onChange={(e) => update(index, { date: e.target.value })}
            />
          </AdminField>
          <AdminField label="Category" htmlFor={`gallery-${index}-category`}>
            <input
              id={`gallery-${index}-category`}
              className={adminInputClass}
              placeholder="category"
              value={row.category}
              onChange={(e) => update(index, { category: e.target.value })}
            />
          </AdminField>
          <AdminField label="Description" htmlFor={`gallery-${index}-description`}>
            <textarea
              id={`gallery-${index}-description`}
              className={`${adminInputClass} min-h-[60px]`}
              placeholder="description"
              value={row.description}
              onChange={(e) => update(index, { description: e.target.value })}
            />
          </AdminField>
        </div>
      ))}
      <button type="button" onClick={addRow} className={adminBtnPrimary}>
        Add image row
      </button>
    </div>
  );
}