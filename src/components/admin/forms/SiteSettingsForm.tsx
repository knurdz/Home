"use client";

import { useState } from "react";
import { AdminFieldset, AdminFormActions } from "@/components/admin/AdminForm";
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
        <div key={i} className="flex gap-2 flex-wrap">
          <input
            className={`${adminInputClass} w-24`}
            value={row.number}
            onChange={(e) =>
              setRows((prev) =>
                prev.map((r, j) => (j === i ? { ...r, number: e.target.value } : r)),
              )
            }
            placeholder="20+"
          />
          <input
            className={`${adminInputClass} flex-1`}
            value={row.label}
            onChange={(e) =>
              setRows((prev) =>
                prev.map((r, j) => (j === i ? { ...r, label: e.target.value } : r)),
              )
            }
            placeholder="Label"
          />
          <button type="button" className="text-xs text-red-400" onClick={() => setRows((p) => p.filter((_, j) => j !== i))}>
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
        <div key={i} className="flex gap-2">
          <input
            className={`${adminInputClass} w-16`}
            value={row.id}
            onChange={(e) =>
              setRows((prev) =>
                prev.map((r, j) => (j === i ? { ...r, id: e.target.value } : r)),
              )
            }
          />
          <input
            className={`${adminInputClass} flex-1`}
            value={row.text}
            onChange={(e) =>
              setRows((prev) =>
                prev.map((r, j) => (j === i ? { ...r, text: e.target.value } : r)),
              )
            }
          />
          <button type="button" className="text-xs text-red-400" onClick={() => setRows((p) => p.filter((_, j) => j !== i))}>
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
        <div key={i} className="space-y-1 border border-border rounded p-2">
          <input
            className={adminInputClass}
            value={row.title}
            onChange={(e) =>
              setRows((prev) =>
                prev.map((r, j) => (j === i ? { ...r, title: e.target.value } : r)),
              )
            }
            placeholder="Title"
          />
          <textarea
            className={`${adminInputClass} min-h-[60px]`}
            value={row.description}
            onChange={(e) =>
              setRows((prev) =>
                prev.map((r, j) => (j === i ? { ...r, description: e.target.value } : r)),
              )
            }
          />
        </div>
      ))}
    </div>
  );
}

export function CommunitySettingsForm({ data }: { data: CommunityBundle }) {
  return (
    <form action={saveCommunitySettings} className="space-y-4 max-w-2xl">
      <AdminFieldset title="Vision & mission">
        <textarea name="vision" defaultValue={data.vision} className={`${adminInputClass} min-h-[80px]`} />
        <textarea name="mission" defaultValue={data.mission} className={`${adminInputClass} min-h-[80px]`} />
        <textarea name="alwaysBuildingLine" defaultValue={data.alwaysBuildingLine} className={`${adminInputClass} min-h-[60px]`} />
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
      <input name="headline" defaultValue={data.headline ?? ""} className={adminInputClass} />
      <textarea name="body" defaultValue={data.body ?? ""} className={`${adminInputClass} min-h-[100px]`} />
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
      <input name="email" defaultValue={data.email ?? ""} className={adminInputClass} />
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
        <input
          key={key}
          name={key}
          defaultValue={s[key] ?? ""}
          placeholder={key}
          className={adminInputClass}
        />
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
      <input name="introVideoId" defaultValue={videoId} className={adminInputClass} />
      <button type="submit" className={adminBtnPrimary}>
        Save video id
      </button>
    </form>
  );
}