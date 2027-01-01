"use client";

import { useState } from "react";
import { AdminField, AdminFieldset } from "@/components/admin/AdminForm";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import {
  saveCommunitySettings,
  saveContactSettings,
  saveIntroVideo,
  saveJoinUsSettings,
} from "@/app/admin/settings/actions";
import type { CommunityStat, CommunityValue, Protocol } from "@/data/community";

type CommunityBundle = {
  vision: string;
  mission: string;
  alwaysBuildingLine: string;
  protocols: Protocol[];
  communityStats: CommunityStat[];
  communityValues: CommunityValue[];
};

function RepeatableStats({
  name,
  initial,
}: {
  name: string;
  initial: CommunityStat[];
}) {
  const [rows, setRows] = useState(initial);
  return (
    <div className="space-y-2">
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      {rows.map((row, i) => (
        <div key={i} className="flex gap-2 flex-wrap items-end">
          <AdminField label="Stat number" htmlFor={`stat-${i}-number`} className="space-y-1">
            <input
              id={`stat-${i}-number`}
              className={`${adminInputClass} w-24`}
              value={row.number}
              onChange={(e) =>
                setRows((prev) =>
                  prev.map((r, j) => (j === i ? { ...r, number: e.target.value } : r)),
                )
              }
              placeholder="20+"
            />
          </AdminField>
          <AdminField label="Stat label" htmlFor={`stat-${i}-label`} className="space-y-1 flex-1 min-w-[8rem]">
            <input
              id={`stat-${i}-label`}
              className={`${adminInputClass} w-full`}
              value={row.label}
              onChange={(e) =>
                setRows((prev) =>
                  prev.map((r, j) => (j === i ? { ...r, label: e.target.value } : r)),
                )
              }
              placeholder="Label"
            />
          </AdminField>
          <button type="button" className="text-xs text-red-400 pb-2" onClick={() => setRows((p) => p.filter((_, j) => j !== i))}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className={adminBtnPrimary}
        onClick={() => setRows((p) => [...p, { number: "", label: "" }])}
      >
        Add stat
      </button>
    </div>
  );
}

function RepeatableProtocols({
  name,
  initial,
}: {
  name: string;
  initial: Protocol[];
}) {
  const [rows, setRows] = useState(initial);
  return (
    <div className="space-y-2">
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      {rows.map((row, i) => (
        <div key={i} className="flex gap-2 items-end">
          <AdminField label="Protocol ID" htmlFor={`protocol-${i}-id`} className="space-y-1">
            <input
              id={`protocol-${i}-id`}
              className={`${adminInputClass} w-16`}
              value={row.id}
              onChange={(e) =>
                setRows((prev) =>
                  prev.map((r, j) => (j === i ? { ...r, id: e.target.value } : r)),
                )
              }
            />
          </AdminField>
          <AdminField label="Protocol text" htmlFor={`protocol-${i}-text`} className="space-y-1 flex-1">
            <input
              id={`protocol-${i}-text`}
              className={`${adminInputClass} w-full`}
              value={row.text}
              onChange={(e) =>
                setRows((prev) =>
                  prev.map((r, j) => (j === i ? { ...r, text: e.target.value } : r)),
                )
              }
            />
          </AdminField>
          <button type="button" className="text-xs text-red-400 pb-2" onClick={() => setRows((p) => p.filter((_, j) => j !== i))}>
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className={adminBtnPrimary}
        onClick={() => setRows((p) => [...p, { id: String(p.length + 1).padStart(2, "0"), text: "" }])}
      >
        Add protocol
      </button>
    </div>
  );
}

function RepeatableValues({
  name,
  initial,
}: {
  name: string;
  initial: CommunityValue[];
}) {
  const [rows, setRows] = useState(initial);
  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      {rows.map((row, i) => (
        <div key={i} className="space-y-2 border border-border rounded p-2">
          <AdminField label="Value title" htmlFor={`value-${i}-title`}>
            <input
              id={`value-${i}-title`}
              className={adminInputClass}
              value={row.title}
              onChange={(e) =>
                setRows((prev) =>
                  prev.map((r, j) => (j === i ? { ...r, title: e.target.value } : r)),
                )
              }
              placeholder="Title"
            />
          </AdminField>
          <AdminField label="Value description" htmlFor={`value-${i}-description`}>
            <textarea
              id={`value-${i}-description`}
              className={`${adminInputClass} min-h-[60px]`}
              value={row.description}
              onChange={(e) =>
                setRows((prev) =>
                  prev.map((r, j) => (j === i ? { ...r, description: e.target.value } : r)),
                )
              }
            />
          </AdminField>
        </div>
      ))}
    </div>
  );
}

const SOCIAL_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  x: "X",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  youtube: "YouTube",
  whatsapp: "WhatsApp",
};

export function CommunitySettingsForm({ data }: { data: CommunityBundle }) {
  return (
    <form action={saveCommunitySettings} className="space-y-4 max-w-2xl">
      <AdminFieldset title="Vision & mission">
        <AdminField label="Vision" htmlFor="community-vision">
          <textarea
            id="community-vision"
            name="vision"
            defaultValue={data.vision}
            className={`${adminInputClass} min-h-[80px]`}
          />
        </AdminField>
        <AdminField label="Mission" htmlFor="community-mission">
          <textarea
            id="community-mission"
            name="mission"
            defaultValue={data.mission}
            className={`${adminInputClass} min-h-[80px]`}
          />
        </AdminField>
        <AdminField label="Always building line" htmlFor="community-alwaysBuildingLine">
          <textarea
            id="community-alwaysBuildingLine"
            name="alwaysBuildingLine"
            defaultValue={data.alwaysBuildingLine}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
      </AdminFieldset>
      <AdminFieldset title="Community stats">
        <RepeatableStats name="statsJson" initial={data.communityStats} />
      </AdminFieldset>
      <AdminFieldset title="Values">
        <RepeatableValues name="valuesJson" initial={data.communityValues} />
      </AdminFieldset>
      <AdminFieldset title="Protocols">
        <RepeatableProtocols name="protocolsJson" initial={data.protocols} />
      </AdminFieldset>
      <button type="submit" className={adminBtnPrimary}>
        Save community copy
      </button>
    </form>
  );
}

export function JoinUsSettingsForm({
  data,
}: {
  data: { intakeOpen?: boolean; headline?: string; body?: string };
}) {
  return (
    <form action={saveJoinUsSettings} className="space-y-3 max-w-xl">
      <h2 className="mono-font text-sm font-bold">Join us page</h2>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="intakeOpen" defaultChecked={Boolean(data.intakeOpen)} />
        Intake open
      </label>
      <AdminField label="Headline" htmlFor="joinus-headline">
        <input id="joinus-headline" name="headline" defaultValue={data.headline ?? ""} className={adminInputClass} />
      </AdminField>
      <AdminField label="Body" htmlFor="joinus-body">
        <textarea
          id="joinus-body"
          name="body"
          defaultValue={data.body ?? ""}
          className={`${adminInputClass} min-h-[100px]`}
        />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Save join us
      </button>
    </form>
  );
}

export function ContactSettingsForm({
  data,
}: {
  data: {
    email?: string;
    social?: Record<string, string>;
  };
}) {
  const s = data.social ?? {};
  return (
    <form action={saveContactSettings} className="space-y-3 max-w-xl">
      <h2 className="mono-font text-sm font-bold">Contact & social</h2>
      <AdminField label="Email" htmlFor="contact-email">
        <input id="contact-email" name="email" defaultValue={data.email ?? ""} className={adminInputClass} />
      </AdminField>
      {(
        [
          "linkedin",
          "github",
          "x",
          "instagram",
          "facebook",
          "tiktok",
          "youtube",
          "whatsapp",
        ] as const
      ).map((key) => (
        <AdminField key={key} label={SOCIAL_LABELS[key]} htmlFor={`contact-${key}`}>
          <input
            id={`contact-${key}`}
            name={key}
            defaultValue={s[key] ?? ""}
            placeholder={key}
            className={adminInputClass}
          />
        </AdminField>
      ))}
      <button type="submit" className={adminBtnPrimary}>
        Save contact
      </button>
    </form>
  );
}

export function IntroVideoForm({ videoId }: { videoId: string }) {
  return (
    <form action={saveIntroVideo} className="space-y-3 max-w-md">
      <h2 className="mono-font text-sm font-bold">Home intro video (YouTube id)</h2>
      <AdminField label="YouTube video ID" htmlFor="intro-video-id">
        <input id="intro-video-id" name="introVideoId" defaultValue={videoId} className={adminInputClass} />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Save video id
      </button>
    </form>
  );
}