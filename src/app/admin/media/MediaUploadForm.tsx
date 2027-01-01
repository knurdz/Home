"use client";

import { useId, useState } from "react";
import { AdminField } from "@/components/admin/AdminForm";

export default function MediaUploadForm() {
  const folderId = useId();
  const fileId = useId();
  const [path, setPath] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setPath(null);
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: data,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error ?? "Upload failed");
        return;
      }
      setPath(json.path);
      form.reset();
    } catch {
      setError("Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 max-w-lg">
      <form onSubmit={onSubmit} className="space-y-3">
        <AdminField label="Subfolder" htmlFor={folderId}>
          <input
            id={folderId}
            name="folder"
            defaultValue="media"
            placeholder="Subfolder"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
          />
        </AdminField>
        <AdminField label="Image file" htmlFor={fileId}>
          <input id={fileId} name="file" type="file" accept="image/*" required className="text-sm" />
        </AdminField>
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-foreground text-background px-4 py-2 text-sm mono-font disabled:opacity-60"
        >
          {loading ? "Uploading…" : "Upload image"}
        </button>
      </form>
      {error && <p className="text-sm text-red-400">{error}</p>}
      {path && (
        <p className="mono-font text-sm text-green-500 break-all">
          Copied path: {path}
        </p>
      )}
    </div>
  );
}