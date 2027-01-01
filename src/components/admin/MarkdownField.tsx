"use client";

import { useId, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { adminInputClass } from "@/components/admin/admin-styles";

export default function MarkdownField({
  name,
  label = "Body (Markdown)",
  defaultValue = "",
  rows = 14,
}: {
  name: string;
  label?: string;
  defaultValue?: string;
  rows?: number;
}) {
  const textareaId = useId();
  const [value, setValue] = useState(defaultValue);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={textareaId} className="mono-font text-xs text-muted">
          {label}
        </label>
        <button
          type="button"
          className="text-xs mono-font text-green-500 hover:underline"
          onClick={() => setShowPreview((p) => !p)}
        >
          {showPreview ? "Edit" : "Preview"}
        </button>
      </div>
      {showPreview ? (
        <div className="prose prose-invert prose-sm max-w-none rounded-lg border border-border bg-card p-4 min-h-[200px]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
        </div>
      ) : (
        <textarea
          id={textareaId}
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={rows}
          className={`${adminInputClass} font-mono text-xs min-h-[200px]`}
        />
      )}
    </div>
  );
}