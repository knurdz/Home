"use client";

import ImageField from "@/components/admin/ImageField";
import { AdminField } from "@/components/admin/AdminForm";
import { createPartner } from "@/app/admin/content-actions";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";

export default function NewPartnerClient() {
  return (
    <form action={createPartner} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New partner</h1>
      <AdminField label="Name" htmlFor="new-partner-name">
        <input id="new-partner-name" name="name" required className={adminInputClass} placeholder="Name" />
      </AdminField>
      <ImageField name="logo" label="Logo" defaultValue="" folder="partners" required />
      <AdminField label="Website" htmlFor="new-partner-website">
        <input id="new-partner-website" name="website" defaultValue="https://" className={adminInputClass} />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Create partner
      </button>
      <a href="/admin/partners" className="block text-sm text-muted mono-font">
        ← Back
      </a>
    </form>
  );
}