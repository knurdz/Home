"use client";

import { adminBtnPrimary } from "@/components/admin/admin-styles";

export const adminFieldLabelClass =
  "mono-font text-xs text-muted-foreground block";

export function AdminField({
  label,
  htmlFor,
  children,
  className = "space-y-1",
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={adminFieldLabelClass}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function AdminFormActions({
  saveLabel = "Save",
  backHref,
}: {
  saveLabel?: string;
  backHref?: string;
}) {
  return (
    <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
      <button type="submit" className={adminBtnPrimary}>
        {saveLabel}
      </button>
      {backHref && (
        <a href={backHref} className="text-sm text-muted hover:text-foreground mono-font py-2">
          ← Back to list
        </a>
      )}
    </div>
  );
}

export function AdminFieldset({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-3 rounded-lg border border-border p-4">
      <legend className="px-1 mono-font text-xs text-green-500">{title}</legend>
      {children}
    </fieldset>
  );
}