"use client";

import { useState } from "react";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";

type Phase = { title: string; date?: string; description: string };

export default function RepeatableProgramPhases({
  name,
  initial,
}: {
  name: string;
  initial: Phase[];
}) {
  const [rows, setRows] = useState<Phase[]>(initial);

  function update(index: number, patch: Partial<Phase>) {
    setRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      {rows.map((row, index) => (
        <div key={index} className="space-y-2 border border-border rounded p-3">
          <input
            className={adminInputClass}
            placeholder="Title"
            value={row.title}
            onChange={(e) => update(index, { title: e.target.value })}
          />
          <input
            className={adminInputClass}
            placeholder="Date (optional)"
            value={row.date ?? ""}
            onChange={(e) => update(index, { date: e.target.value || undefined })}
          />
          <textarea
            className={`${adminInputClass} min-h-[60px]`}
            placeholder="Description"
            value={row.description}
            onChange={(e) => update(index, { description: e.target.value })}
          />
          <button
            type="button"
            className="text-xs text-red-400"
            onClick={() => setRows((prev) => prev.filter((_, i) => i !== index))}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className={adminBtnPrimary}
        onClick={() => setRows((prev) => [...prev, { title: "", description: "" }])}
      >
        Add phase
      </button>
    </div>
  );
}