import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createAchievement } from "@/app/admin/content-actions";

export default function NewAchievementPage() {
  return (
    <form action={createAchievement} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New achievement</h1>
      <input name="title" required placeholder="Title" className={adminInputClass} />
      <input name="slug" placeholder="Slug (optional)" className={adminInputClass} />
      <button type="submit" className={adminBtnPrimary}>
        Create and edit
      </button>
    </form>
  );
}