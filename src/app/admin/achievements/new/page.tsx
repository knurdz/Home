import { AdminField } from "@/components/admin/AdminForm";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createAchievement } from "@/app/admin/content-actions";

export default function NewAchievementPage() {
  return (
    <form action={createAchievement} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New achievement</h1>
      <AdminField label="Title" htmlFor="new-achievement-title">
        <input id="new-achievement-title" name="title" required placeholder="Title" className={adminInputClass} />
      </AdminField>
      <AdminField label="Slug (optional)" htmlFor="new-achievement-slug">
        <input id="new-achievement-slug" name="slug" placeholder="Slug (optional)" className={adminInputClass} />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Create and edit
      </button>
    </form>
  );
}