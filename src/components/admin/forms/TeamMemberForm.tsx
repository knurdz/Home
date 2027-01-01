"use client";

import ImageField from "@/components/admin/ImageField";
import { AdminField } from "@/components/admin/AdminForm";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { saveMember, saveTeamRole } from "@/app/admin/content-actions";

export function MemberEditForm({
  member,
}: {
  member: {
    id: string;
    name: string;
    nickname: string | null;
    role: string;
    bio: string;
    image: string;
    github: string | null;
    linkedin: string | null;
    sortOrder: number;
  };
}) {
  const p = member.id;

  return (
    <form action={saveMember} className="space-y-2 rounded-lg border border-border p-4">
      <input type="hidden" name="id" value={member.id} />
      <AdminField label="Name" htmlFor={`${p}-name`}>
        <input id={`${p}-name`} name="name" defaultValue={member.name} className={adminInputClass} />
      </AdminField>
      <AdminField label="Nickname" htmlFor={`${p}-nickname`}>
        <input id={`${p}-nickname`} name="nickname" defaultValue={member.nickname ?? ""} className={adminInputClass} />
      </AdminField>
      <AdminField label="Role" htmlFor={`${p}-role`}>
        <input id={`${p}-role`} name="role" defaultValue={member.role} className={adminInputClass} />
      </AdminField>
      <ImageField name="image" label="Photo" defaultValue={member.image} folder="team" />
      <AdminField label="GitHub" htmlFor={`${p}-github`}>
        <input id={`${p}-github`} name="github" defaultValue={member.github ?? ""} className={adminInputClass} />
      </AdminField>
      <AdminField label="LinkedIn" htmlFor={`${p}-linkedin`}>
        <input id={`${p}-linkedin`} name="linkedin" defaultValue={member.linkedin ?? ""} className={adminInputClass} />
      </AdminField>
      <AdminField label="Sort order" htmlFor={`${p}-sortOrder`}>
        <input
          id={`${p}-sortOrder`}
          name="sortOrder"
          type="number"
          defaultValue={member.sortOrder}
          className={adminInputClass}
        />
      </AdminField>
      <AdminField label="Bio" htmlFor={`${p}-bio`}>
        <textarea id={`${p}-bio`} name="bio" defaultValue={member.bio} className={`${adminInputClass} min-h-[80px]`} />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Save member
      </button>
    </form>
  );
}

export function TeamRoleEditForm({
  role,
}: {
  role: {
    id: string;
    title: string;
    memberGithub: string;
    level: number;
    sortOrder: number;
  };
}) {
  const p = role.id;

  return (
    <form action={saveTeamRole} className="space-y-2 rounded-lg border border-border p-4">
      <input type="hidden" name="id" value={role.id} />
      <AdminField label="Title" htmlFor={`${p}-title`}>
        <input id={`${p}-title`} name="title" defaultValue={role.title} className={adminInputClass} />
      </AdminField>
      <AdminField label="GitHub username" htmlFor={`${p}-memberGithub`}>
        <input
          id={`${p}-memberGithub`}
          name="memberGithub"
          defaultValue={role.memberGithub}
          className={adminInputClass}
        />
      </AdminField>
      <AdminField label="Level" htmlFor={`${p}-level`}>
        <input id={`${p}-level`} name="level" type="number" defaultValue={role.level} className={adminInputClass} />
      </AdminField>
      <AdminField label="Sort order" htmlFor={`${p}-sortOrder`}>
        <input
          id={`${p}-sortOrder`}
          name="sortOrder"
          type="number"
          defaultValue={role.sortOrder}
          className={adminInputClass}
        />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Save role
      </button>
    </form>
  );
}