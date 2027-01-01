"use client";

import { useId, useState } from "react";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import AdminImagePreview from "@/components/admin/AdminImagePreview";
import {
  resolveImagePreviewVariant,
  type ImagePreviewVariant,
} from "@/components/admin/image-preview-presets";

type ImageFieldProps = {
  name: string;
  label?: string;
  defaultValue?: string;
  folder?: string;
  required?: boolean;
  /** When set, path is not submitted under `name` (use parent hidden JSON field). */
  onPathChange?: (path: string) => void;
  suppressName?: boolean;
  /** Override auto-detected preview (from folder + field name). */
  previewVariant?: ImagePreviewVariant;
  previewObjectPosition?: string;
  previewObjectFit?: "cover" | "contain";
};

export default function ImageField({
  name,
  label = "Image",
  defaultValue = "",
  folder = "media",
  required = false,
  onPathChange,
  suppressName = false,
  previewVariant,
  previewObjectPosition,
  previewObjectFit,
}: ImageFieldProps) {
  const [path, setPath] = useState(defaultValue);
  const variant =
    previewVariant ?? resolveImagePreviewVariant(folder, name);

  function setPathBoth(next: string) {
    setPath(next);
    onPathChange?.(next);
  }
  const pathInputId = useId();
  const fileInputId = useId();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    const data = new FormData();
    data.set("file", file);
    data.set("folder", folder);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error ?? "Upload failed");
        return;
      }
      setPathBoth(json.path);
    } catch {
      setError("Upload failed");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  const previewSrc = path || null;

  return (
    <div className="space-y-2">
      <p className="mono-font text-xs text-muted-foreground">{label}</p>
      {!suppressName && (
        <input type="hidden" name={name} value={path} required={required && !path} />
      )}
      {previewSrc && (
        <AdminImagePreview
          src={previewSrc}
          variant={variant}
          size="field"
          objectPosition={previewObjectPosition}
          objectFit={previewObjectFit}
        />
      )}
      <div className="flex flex-wrap items-end gap-2">
        <div className="space-y-1">
          <span className="mono-font text-xs text-muted-foreground block">Upload file</span>
          <label htmlFor={fileInputId} className="cursor-pointer">
            <span className={`${adminBtnPrimary} inline-block`}>
              {uploading ? "Uploading…" : "Choose file"}
            </span>
            <input
              id={fileInputId}
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={uploading}
              onChange={onFileChange}
            />
          </label>
        </div>
        <div className="min-w-[12rem] flex-1 space-y-1">
          <label htmlFor={pathInputId} className="mono-font text-xs text-muted-foreground block">
            Image path
          </label>
          <input
            id={pathInputId}
            type="text"
            value={path}
            onChange={(e) => setPathBoth(e.target.value)}
            placeholder="/uploads/… or /banner/…"
            className={`${adminInputClass} w-full`}
          />
        </div>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}