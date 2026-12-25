"use client";

import ImageField from "@/components/admin/ImageField";
import { partnerLogoPreviewVariant } from "@/components/admin/image-preview-presets";
import RepeatablePartnerProjects from "@/components/admin/RepeatablePartnerProjects";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { savePartner, saveStrategicPartner } from "@/app/admin/content-actions";

type PartnerRow = {
  id: string;
  name: string;
  logo: string;
  logoLight: string | null;
  logoClassName: string | null;
  website: string;
  description: string;
  type: string | null;
  projects: unknown;
  sortOrder: number;
};

export function PartnerEditForm({ partner }: { partner: PartnerRow }) {
  const projects = Array.isArray(partner.projects)
    ? (partner.projects as { name: string; url: string; status: string }[])
    : [];

  const logoPreview = partnerLogoPreviewVariant(partner.logoClassName);

  return (
    <form action={savePartner} className="space-y-3 rounded-lg border border-border p-4">
      <input type="hidden" name="id" value={partner.id} />
      <input name="name" defaultValue={partner.name} className={adminInputClass} />
      <ImageField
        name="logo"
        label="Logo"
        defaultValue={partner.logo}
        folder="partners"
        previewVariant={logoPreview}
        previewObjectFit={logoPreview === "team-avatar" ? "cover" : "contain"}
      />
      <ImageField
        name="logoLight"
        label="Logo (light)"
        defaultValue={partner.logoLight ?? ""}
        folder="partners"
        previewVariant={logoPreview}
        previewObjectFit={logoPreview === "team-avatar" ? "cover" : "contain"}
      />
      <input name="logoClassName" defaultValue={partner.logoClassName ?? ""} className={adminInputClass} />
      <input name="website" defaultValue={partner.website} className={adminInputClass} />
      <input name="type" defaultValue={partner.type ?? ""} className={adminInputClass} />
      <input name="sortOrder" type="number" defaultValue={partner.sortOrder} className={adminInputClass} />
      <textarea name="description" defaultValue={partner.description} className={`${adminInputClass} min-h-[80px]`} />
      <p className="mono-font text-xs text-muted">Collaborations</p>
      <RepeatablePartnerProjects name="projectsJson" initial={projects} />
      <button type="submit" className={adminBtnPrimary}>
        Save partner
      </button>
    </form>
  );
}

export function StrategicPartnerForm({
  name,
  logo,
}: {
  name: string;
  logo: string;
}) {
  return (
    <form action={saveStrategicPartner} className="space-y-3 max-w-md rounded-lg border border-border p-4">
      <h1 className="text-xl font-bold mono-font">Strategic partner</h1>
      <input name="name" defaultValue={name} className={adminInputClass} />
      <ImageField name="logo" label="Logo" defaultValue={logo} folder="partners" />
      <button type="submit" className={adminBtnPrimary}>
        Save strategic partner
      </button>
    </form>
  );
}