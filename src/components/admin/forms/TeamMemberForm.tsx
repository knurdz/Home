"use client";

import ImageField from "@/components/admin/ImageField";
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
  return (
    <form action={saveMember} className="space-y-2 rounded-lg border border-border p-4">
      <input type="hidden" name="id" value={member.id} />
      <input name="name" defaultValue={member.name} className={adminInputClass} />
      <input name="nickname" defaultValue={member.nickname ?? ""} className={adminInputClass} />
      <input name="role" defaultValue={member.role} className={adminInputClass} />
      <ImageField name="image" label="Photo" defaultValue={member.image} folder="team" />
      <input name="github" defaultValue={member.github ?? ""} className={adminInputClass} />
      <input name="linkedin" defaultValue={member.linkedin ?? ""} className={adminInputClass} />
      <input name="sortOrder" type="number" defaultValue={member.sortOrder} className={adminInputClass} />
      <textarea name="bio" defaultValue={member.bio} className={`${adminInputClass} min-h-[80px]`} />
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
  return (
    <form action={saveTeamRole} className="space-y-2 rounded-lg border border-border p-4">
      <input type="hidden" name="id" value={role.id} />
      <input name="title" defaultValue={role.title} className={adminInputClass} />
      <input name="memberGithub" defaultValue={role.memberGithub} className={adminInputClass} />
      <input name="level" type="number" defaultValue={role.level} className={adminInputClass} />
      <input name="sortOrder" type="number" defaultValue={role.sortOrder} className={adminInputClass} />
      <button type="submit" className={adminBtnPrimary}>
        Save role
      </button>
    </form>
  );
}