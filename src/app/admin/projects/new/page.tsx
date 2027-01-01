import { AdminField } from "@/components/admin/AdminForm";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createProject } from "@/app/admin/content-actions";

export default function NewProjectPage() {
  return (
    <form action={createProject} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New project</h1>
      <AdminField label="Project name" htmlFor="new-project-name">
        <input id="new-project-name" name="name" required placeholder="Project name" className={adminInputClass} />
      </AdminField>
      <AdminField label="Title (optional)" htmlFor="new-project-title">
        <input id="new-project-title" name="title" placeholder="Title (optional)" className={adminInputClass} />
      </AdminField>
      <AdminField label="Slug (optional)" htmlFor="new-project-slug">
        <input id="new-project-slug" name="slug" placeholder="Slug (optional)" className={adminInputClass} />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Create and edit
      </button>
    </form>
  );
}