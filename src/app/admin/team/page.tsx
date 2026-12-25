import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { MemberCreatePanel } from "@/components/admin/quick-create";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { MemberEditForm, TeamRoleEditForm } from "@/components/admin/forms/TeamMemberForm";
import {
  createTeamRole,
  deleteMember,
  deleteTeamRole,
} from "@/app/admin/content-actions";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";

export default async function AdminTeamPage() {
  const [members, roles] = await Promise.all([
    prisma.member.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.teamRole.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <div className="space-y-12">
      <section>
        <AdminPageHeader title="Team members" actions={<MemberCreatePanel />} />
        <div className="space-y-4">
          {members.map((m) => (
            <div key={m.id}>
              <MemberEditForm member={m} />
              <div className="mt-2">
                <ConfirmDelete action={deleteMember} hiddenFields={{ id: m.id }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mono-font mb-4">Org roles</h2>
        <form action={createTeamRole} className="rounded-lg border border-dashed border-border p-4 space-y-2 mb-6 max-w-md">
          <p className="mono-font text-xs text-muted">Add role slot</p>
          <input name="id" placeholder="id e.g. design" className={adminInputClass} />
          <input name="title" required placeholder="Title" className={adminInputClass} />
          <input name="memberGithub" placeholder="GitHub username" className={adminInputClass} />
          <input name="level" type="number" defaultValue={3} className={adminInputClass} />
          <button type="submit" className={adminBtnPrimary}>
            Add role
          </button>
        </form>
        <div className="space-y-4">
          {roles.map((r) => (
            <div key={r.id}>
              <TeamRoleEditForm role={r} />
              <div className="mt-2">
                <ConfirmDelete action={deleteTeamRole} hiddenFields={{ id: r.id }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}