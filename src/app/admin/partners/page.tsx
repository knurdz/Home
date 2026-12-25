import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { PartnerCreatePanel } from "@/components/admin/quick-create";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import {
  PartnerEditForm,
  StrategicPartnerForm,
} from "@/components/admin/forms/PartnerForm";
import { deletePartner } from "@/app/admin/content-actions";

export default async function AdminPartnersPage() {
  const [partners, strategic] = await Promise.all([
    prisma.partner.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.strategicPartner.findFirst(),
  ]);

  return (
    <div className="space-y-10">
      <StrategicPartnerForm
        name={strategic?.name ?? ""}
        logo={strategic?.logo ?? ""}
      />

      <div>
        <AdminPageHeader title="Partners" actions={<PartnerCreatePanel />} />
        <div className="space-y-6">
          {partners.map((p) => (
            <div key={p.id} className="space-y-2">
              <PartnerEditForm partner={p} />
              <ConfirmDelete
                action={deletePartner}
                hiddenFields={{ id: p.id }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}