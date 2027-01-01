import { AdminField } from "@/components/admin/AdminForm";
import { createMember } from "@/app/admin/content-actions";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";

export default function NewMemberPage() {
  return (
    <form action={createMember} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New team member</h1>
      <AdminField label="Full name" htmlFor="new-member-name">
        <input id="new-member-name" name="name" required className={adminInputClass} placeholder="Full name" />
      </AdminField>
      <AdminField label="Role label" htmlFor="new-member-role">
        <input id="new-member-role" name="role" className={adminInputClass} placeholder="Role label" />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Create member
      </button>
      <a href="/admin/team" className="block text-sm mono-font text-muted">
        ← Back
      </a>
    </form>
  );
}