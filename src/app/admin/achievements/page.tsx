import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { AchievementCreatePanel } from "@/components/admin/quick-create";
import AdminItemCard from "@/components/admin/AdminItemCard";
import { prisma } from "@/lib/prisma";
import { deleteAchievement } from "@/app/admin/content-actions";

export default async function AdminAchievementsListPage() {
  const rows = await prisma.achievement.findMany({ orderBy: { orderNum: "asc" } });

  return (
    <div>
      <AdminPageHeader title="Achievements" actions={<AchievementCreatePanel />} />
      <div className="grid gap-4">
        {rows.map((a) => (
          <AdminItemCard
            key={a.slug}
            title={a.title}
            meta={a.slug}
            imageSrc={a.image}
            previewFolder="achievements"
            previewFieldName="image"
            editHref={`/admin/achievements/${a.slug}`}
            deleteAction={deleteAchievement}
            deleteFields={{ slug: a.slug }}
          />
        ))}
      </div>
    </div>
  );
}