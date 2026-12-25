import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createProject } from "@/app/admin/content-actions";

export default function NewProjectPage() {
  return (
    <form action={createProject} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New project</h1>
      <input name="name" required placeholder="Project name" className={adminInputClass} />
      <input name="title" placeholder="Title (optional)" className={adminInputClass} />
      <input name="slug" placeholder="Slug (optional)" className={adminInputClass} />
      <button type="submit" className={adminBtnPrimary}>
        Create and edit
      </button>
    </form>
  );
}