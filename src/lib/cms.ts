import { prisma } from "@/lib/prisma";
import { withDbFallback } from "@/lib/safe-db";
import type { BannerBadge, BannerSlide } from "@/data/banners";
import type { Member } from "@/data/members";
import type { CommunityStat, CommunityValue, Protocol } from "@/data/community";
import type { TeamRoleSlot } from "@/data/team";
import { getMemberGithubUsername } from "@/data/members";

export type GalleryRecord = {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  date: string;
  category: string;
  tags: string[];
  section: string;
};

export async function getBannerSlides(): Promise<BannerSlide[]> {
  return withDbFallback(async () => {
  const rows = await prisma.bannerSlide.findMany({
    orderBy: { sortOrder: "asc" },
  });
  return rows.map((row) => ({
    id: row.id,
    image: row.image,
    title: row.title,
    description: row.description,
    badge: row.badge as BannerBadge,
    objectPosition: row.objectPosition ?? undefined,
  }));
  }, []);
}

export async function getCommunityBundle() {
  return withDbFallback(async () => {
  const row = await prisma.siteSetting.findUnique({
    where: { key: "community" },
  });
  const value = (row?.value ?? {}) as {
    vision?: string;
    mission?: string;
    alwaysBuildingLine?: string;
    protocols?: Protocol[];
    communityStats?: CommunityStat[];
    communityValues?: CommunityValue[];
    teamCounts?: CommunityStat[];
  };
  return {
    vision: value.vision ?? "",
    mission: value.mission ?? "",
    alwaysBuildingLine: value.alwaysBuildingLine ?? "",
    protocols: value.protocols ?? [],
    communityStats: value.communityStats ?? [],
    communityValues: value.communityValues ?? [],
    teamCounts: value.teamCounts ?? [],
  };
  }, {
    vision: "",
    mission: "",
    alwaysBuildingLine: "",
    protocols: [],
    communityStats: [],
    communityValues: [],
    teamCounts: [],
  });
}

export async function getGalleryItems(): Promise<GalleryRecord[]> {
  return withDbFallback(async () => {
  const rows = await prisma.galleryItem.findMany({
    orderBy: [{ date: "desc" }, { sortOrder: "asc" }],
  });
  return rows.map((row) => ({
    id: row.id,
    section: row.section,
    title: row.title,
    description: row.description,
    src: row.src,
    alt: row.alt,
    date: row.date.toISOString().slice(0, 10),
    category: row.category,
    tags: (row.tags as string[]) ?? [],
  }));
  }, []);
}

export type PartnerProjectLink = {
  name: string;
  slug?: string;
  url: string;
  status: string;
};

export type PartnerRecord = {
  id: string;
  name: string;
  logo: string;
  logoLight?: string;
  logoClassName?: string;
  website: string;
  description: string;
  type?: string;
  projects: PartnerProjectLink[];
};

export async function getPartners(): Promise<PartnerRecord[]> {
  return withDbFallback(async () => {
  const rows = await prisma.partner.findMany({ orderBy: { sortOrder: "asc" } });
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    logo: row.logo,
    logoLight: row.logoLight ?? undefined,
    logoClassName: row.logoClassName ?? undefined,
    website: row.website,
    description: row.description,
    type: row.type ?? undefined,
    projects: (row.projects as PartnerProjectLink[]) ?? [],
  }));
  }, []);
}

export async function getStrategicPartner() {
  return withDbFallback(
    () => prisma.strategicPartner.findFirst(),
    null,
  );
}

export async function getHomeSettings() {
  return withDbFallback(async () => {
  const row = await prisma.siteSetting.findUnique({ where: { key: "home" } });
  const value = (row?.value ?? {}) as { introVideoId?: string };
  return {
    introVideoId: value.introVideoId ?? "tovb5B7Ha_U",
  };
  }, { introVideoId: "tovb5B7Ha_U" });
}

export async function getMembers(): Promise<Member[]> {
  return withDbFallback(async () => {
  const rows = await prisma.member.findMany({ orderBy: { sortOrder: "asc" } });
  return rows.map((row) => ({
    name: row.name,
    nickname: row.nickname ?? undefined,
    role: row.role,
    bio: row.bio,
    image: row.image,
    imageVersion: row.imageVersion ?? undefined,
    github: row.github ?? undefined,
    linkedin: row.linkedin ?? undefined,
  }));
  }, []);
}

export async function getTeamRoles(): Promise<TeamRoleSlot[]> {
  return withDbFallback(async () => {
  const rows = await prisma.teamRole.findMany({ orderBy: { sortOrder: "asc" } });
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    memberGithub: row.memberGithub,
    level: row.level,
  }));
  }, []);
}

export async function getTeamRolesByLevel(): Promise<TeamRoleSlot[][]> {
  const teamRoles = await getTeamRoles();
  const maxLevel = teamRoles.reduce((max, role) => Math.max(max, role.level), 0);
  return Array.from({ length: maxLevel }, (_, index) => {
    const level = index + 1;
    return teamRoles.filter((role) => role.level === level);
  }).filter((roles) => roles.length > 0);
}

export async function resolveTeamMember(
  slot: TeamRoleSlot,
  memberList?: Member[],
): Promise<Member | undefined> {
  const members = memberList ?? (await getMembers());
  const key = slot.memberGithub.toLowerCase();
  return members.find(
    (m) => getMemberGithubUsername(m)?.toLowerCase() === key,
  );
}