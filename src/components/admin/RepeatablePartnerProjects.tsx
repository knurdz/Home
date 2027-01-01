"use client";

import { useState } from "react";
import { AdminField } from "@/components/admin/AdminForm";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";

export type PartnerProjectRow = {
  name: string;
  url: string;
  status: string;
};

const STATUSES = ["live", "development", "design", "upcoming", "beta"];

export default function RepeatablePartnerProjects({
  name,
  initial,
}: {
  name: string;
  initial: PartnerProjectRow[];
}) {
  const [rows, setRows] = useState<PartnerProjectRow[]>(initial);

  function update(index: number, patch: Partial<PartnerProjectRow>) {
    setRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      {rows.map((row, index) => (
        <div key={index} className="grid gap-2 sm:grid-cols-3">
          <AdminField label="Project name" htmlFor={`partner-project-${index}-name`}>
            <input
              id={`partner-project-${index}-name`}
              className={adminInputClass}
              placeholder="Project name"
              value={row.name}
              onChange={(e) => update(index, { name: e.target.value })}
            />
          </AdminField>
          <AdminField label="URL" htmlFor={`partner-project-${index}-url`}>
            <input
              id={`partner-project-${index}-url`}
              className={adminInputClass}
              placeholder="URL"
              value={row.url}
              onChange={(e) => update(index, { url: e.target.value })}
            />
          </AdminField>
          <AdminField label="Status" htmlFor={`partner-project-${index}-status`}>
            <select
              id={`partner-project-${index}-status`}
              className={adminInputClass}
              value={row.status}
              onChange={(e) => update(index, { status: e.target.value })}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </AdminField>
          <button
            type="button"
            className="text-xs text-red-400 sm:col-span-3 text-left"
            onClick={() => setRows((prev) => prev.filter((_, i) => i !== index))}
          >
            Remove row
          </button>
        </div>
      ))}
      <button
        type="button"
        className={adminBtnPrimary}
        onClick={() =>
          setRows((prev) => [...prev, { name: "", url: "", status: "live" }])
        }
      >
        Add collaboration
      </button>
    </div>
  );
}