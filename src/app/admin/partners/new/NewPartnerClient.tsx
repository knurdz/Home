"use client";

import ImageField from "@/components/admin/ImageField";
import { createPartner } from "@/app/admin/content-actions";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";

export default function NewPartnerClient() {
  return (
    <form action={createPartner} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New partner</h1>
      <input name="name" required className={adminInputClass} placeholder="Name" />
      <ImageField name="logo" label="Logo" defaultValue="" folder="partners" required />
      <input name="website" defaultValue="https://" className={adminInputClass} />
      <button type="submit" className={adminBtnPrimary}>
        Create partner
      </button>
      <a href="/admin/partners" className="block text-sm text-muted mono-font">
        ← Back
      </a>
    </form>
  );
}