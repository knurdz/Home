import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AchievementForm from "@/components/admin/forms/AchievementForm";

export default async function AdminAchievementEditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const row = await prisma.achievement.findUnique({ where: { slug } });
  if (!row) notFound();

  return <AchievementForm row={row} />;
}