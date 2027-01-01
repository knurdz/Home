"use client";

import ImageField from "@/components/admin/ImageField";
import { partnerLogoPreviewVariant } from "@/components/admin/image-preview-presets";
import RepeatablePartnerProjects from "@/components/admin/RepeatablePartnerProjects";
import { AdminField } from "@/components/admin/AdminForm";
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
  const p = partner.id;

  return (
    <form action={savePartner} className="space-y-3 rounded-lg border border-border p-4">
      <input type="hidden" name="id" value={partner.id} />
      <AdminField label="Name" htmlFor={`${p}-name`}>
        <input id={`${p}-name`} name="name" defaultValue={partner.name} className={adminInputClass} />
      </AdminField>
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
      <AdminField label="Logo class name" htmlFor={`${p}-logoClassName`}>
        <input
          id={`${p}-logoClassName`}
          name="logoClassName"
          defaultValue={partner.logoClassName ?? ""}
          className={adminInputClass}
        />
      </AdminField>
      <AdminField label="Website" htmlFor={`${p}-website`}>
        <input id={`${p}-website`} name="website" defaultValue={partner.website} className={adminInputClass} />
      </AdminField>
      <AdminField label="Type" htmlFor={`${p}-type`}>
        <input id={`${p}-type`} name="type" defaultValue={partner.type ?? ""} className={adminInputClass} />
      </AdminField>
      <AdminField label="Sort order" htmlFor={`${p}-sortOrder`}>
        <input
          id={`${p}-sortOrder`}
          name="sortOrder"
          type="number"
          defaultValue={partner.sortOrder}
          className={adminInputClass}
        />
      </AdminField>
      <AdminField label="Description" htmlFor={`${p}-description`}>
        <textarea
          id={`${p}-description`}
          name="description"
          defaultValue={partner.description}
          className={`${adminInputClass} min-h-[80px]`}
        />
      </AdminField>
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
      <AdminField label="Name" htmlFor="strategic-partner-name">
        <input id="strategic-partner-name" name="name" defaultValue={name} className={adminInputClass} />
      </AdminField>
      <ImageField name="logo" label="Logo" defaultValue={logo} folder="partners" />
      <button type="submit" className={adminBtnPrimary}>
        Save strategic partner
      </button>
    </form>
  );
}