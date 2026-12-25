"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/admin/guard";
import { revalidatePublicContent } from "@/lib/admin/revalidate";

function jsonField(value: unknown) {
  return JSON.parse(JSON.stringify(value));
}

export async function saveCommunitySettings(formData: FormData) {
  await assertAdmin();
  const vision = String(formData.get("vision") ?? "");
  const mission = String(formData.get("mission") ?? "");
  const alwaysBuildingLine = String(formData.get("alwaysBuildingLine") ?? "");
  const protocolsRaw = String(formData.get("protocolsJson") ?? "[]");
  const statsRaw = String(formData.get("statsJson") ?? "[]");
  const valuesRaw = String(formData.get("valuesJson") ?? "[]");

  let protocols = [];
  let communityStats = [];
  let communityValues = [];
  try {
    protocols = JSON.parse(protocolsRaw);
    communityStats = JSON.parse(statsRaw);
    communityValues = JSON.parse(valuesRaw);
  } catch {
    throw new Error("Invalid JSON in repeatable fields");
  }

  const existing = await prisma.siteSetting.findUnique({ where: { key: "community" } });
  const prev = (existing?.value ?? {}) as Record<string, unknown>;

  await prisma.siteSetting.upsert({
    where: { key: "community" },
    create: {
      key: "community",
      value: jsonField({
        vision,
        mission,
        alwaysBuildingLine,
        protocols,
        communityStats,
        communityValues,
        teamCounts: prev.teamCounts ?? [],
      }),
    },
    update: {
      value: jsonField({
        vision,
        mission,
        alwaysBuildingLine,
        protocols,
        communityStats,
        communityValues,
        teamCounts: prev.teamCounts ?? [],
      }),
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/settings");
}

export async function saveJoinUsSettings(formData: FormData) {
  await assertAdmin();
  await prisma.siteSetting.upsert({
    where: { key: "joinUs" },
    create: {
      key: "joinUs",
      value: jsonField({
        intakeOpen: formData.get("intakeOpen") === "on",
        headline: String(formData.get("headline") ?? ""),
        body: String(formData.get("body") ?? ""),
      }),
    },
    update: {
      value: jsonField({
        intakeOpen: formData.get("intakeOpen") === "on",
        headline: String(formData.get("headline") ?? ""),
        body: String(formData.get("body") ?? ""),
      }),
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/settings");
}

export async function saveContactSettings(formData: FormData) {
  await assertAdmin();
  const social = {
    linkedin: String(formData.get("linkedin") ?? ""),
    github: String(formData.get("github") ?? ""),
    x: String(formData.get("x") ?? ""),
    instagram: String(formData.get("instagram") ?? ""),
    facebook: String(formData.get("facebook") ?? ""),
    tiktok: String(formData.get("tiktok") ?? ""),
    youtube: String(formData.get("youtube") ?? ""),
    whatsapp: String(formData.get("whatsapp") ?? ""),
  };
  await prisma.siteSetting.upsert({
    where: { key: "contact" },
    create: {
      key: "contact",
      value: jsonField({
        email: String(formData.get("email") ?? ""),
        social,
      }),
    },
    update: {
      value: jsonField({
        email: String(formData.get("email") ?? ""),
        social,
      }),
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/settings");
}

export async function saveIntroVideo(formData: FormData) {
  await assertAdmin();
  const videoId = String(formData.get("introVideoId") ?? "").trim();
  const existing = await prisma.siteSetting.findUnique({ where: { key: "home" } });
  const prev = (existing?.value ?? {}) as Record<string, unknown>;
  await prisma.siteSetting.upsert({
    where: { key: "home" },
    create: { key: "home", value: { ...prev, introVideoId: videoId } },
    update: { value: { ...prev, introVideoId: videoId } },
  });
  revalidatePublicContent();
  revalidatePath("/admin/settings");
}

export async function saveSiteSetting(formData: FormData) {
  await assertAdmin();
  const key = String(formData.get("key"));
  const raw = String(formData.get("value") ?? "{}");
  const value = JSON.parse(raw);
  await prisma.siteSetting.upsert({
    where: { key },
    create: { key, value: jsonField(value) },
    update: { value: jsonField(value) },
  });
  revalidatePublicContent();
  revalidatePath("/admin/settings");
}