"use client";

import { useState } from "react";
import { adminBtnDanger } from "@/components/admin/admin-styles";

export default function ConfirmDelete({
  action,
  hiddenFields,
  label = "Delete",
  confirmMessage = "Delete this item?",
}: {
  action: (formData: FormData) => Promise<void>;
  hiddenFields: Record<string, string>;
  label?: string;
  confirmMessage?: string;
}) {
  const [armed, setArmed] = useState(false);

  return (
    <form
      action={async (formData) => {
        await action(formData);
        setArmed(false);
      }}
      className="inline"
    >
      {Object.entries(hiddenFields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      {!armed ? (
        <button
          type="button"
          onClick={() => setArmed(true)}
          className={adminBtnDanger}
        >
          {label}
        </button>
      ) : (
        <span className="inline-flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted">{confirmMessage}</span>
          <button type="submit" className={adminBtnDanger}>
            Confirm
          </button>
          <button
            type="button"
            className="text-xs text-muted hover:text-foreground"
            onClick={() => setArmed(false)}
          >
            Cancel
          </button>
        </span>
      )}
    </form>
  );
}