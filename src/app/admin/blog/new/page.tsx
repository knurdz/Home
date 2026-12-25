import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createBlogPost } from "@/app/admin/content-actions";

export default function NewBlogPage() {
  return (
    <form action={createBlogPost} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New blog post</h1>
      <input name="title" required placeholder="Post title" className={adminInputClass} />
      <input name="slug" placeholder="Slug (optional)" className={adminInputClass} />
      <button type="submit" className={adminBtnPrimary}>
        Create and edit
      </button>
    </form>
  );
}