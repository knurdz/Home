import { AdminField } from "@/components/admin/AdminForm";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createBlogPost } from "@/app/admin/content-actions";

export default function NewBlogPage() {
  return (
    <form action={createBlogPost} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New blog post</h1>
      <AdminField label="Post title" htmlFor="new-blog-title">
        <input id="new-blog-title" name="title" required placeholder="Post title" className={adminInputClass} />
      </AdminField>
      <AdminField label="Slug (optional)" htmlFor="new-blog-slug">
        <input id="new-blog-slug" name="slug" placeholder="Slug (optional)" className={adminInputClass} />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Create and edit
      </button>
    </form>
  );
}