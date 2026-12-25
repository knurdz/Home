import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { BlogCreatePanel } from "@/components/admin/quick-create";
import AdminItemCard from "@/components/admin/AdminItemCard";
import { prisma } from "@/lib/prisma";
import { deleteBlogPost } from "@/app/admin/content-actions";

export default async function AdminBlogListPage() {
  const posts = await prisma.blogPost.findMany({ orderBy: { date: "desc" } });

  return (
    <div>
      <AdminPageHeader title="Blog" actions={<BlogCreatePanel />} />
      <div className="grid gap-4">
        {posts.map((p) => (
          <AdminItemCard
            key={p.slug}
            title={p.title}
            meta={`${p.slug}${p.published ? "" : " · draft"}`}
            imageSrc={p.image}
            previewFolder="blog"
            previewFieldName="image"
            editHref={`/admin/blog/${p.slug}`}
            deleteAction={deleteBlogPost}
            deleteFields={{ slug: p.slug }}
          />
        ))}
      </div>
    </div>
  );
}