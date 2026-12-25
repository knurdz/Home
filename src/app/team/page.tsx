import TeamClient, { type ResolvedTeamSlot } from "@/app/team/TeamClient";
import {
  getMembers,
  getTeamRolesByLevel,
  resolveTeamMember,
} from "@/lib/cms";

export const revalidate = 60;

export default async function TeamPage() {
  const [members, levels] = await Promise.all([
    getMembers(),
    getTeamRolesByLevel(),
  ]);

  const hierarchyLevels: ResolvedTeamSlot[][] = [];
  for (const level of levels) {
    const resolved: ResolvedTeamSlot[] = [];
    for (const slot of level) {
      resolved.push({
        ...slot,
        member: await resolveTeamMember(slot, members),
      });
    }
    hierarchyLevels.push(resolved);
  }

  return <TeamClient hierarchyLevels={hierarchyLevels} />;
}