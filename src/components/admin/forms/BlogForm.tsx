"use client";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import { AdminFormActions } from "@/components/admin/AdminForm";
import { adminInputClass } from "@/components/admin/admin-styles";
import { saveBlogPost } from "@/app/admin/content-actions";

export default function BlogForm({
  post,
}: {
  post: {
    slug: string;
    title: string;
    description: string;
    author: string;
    published: boolean;
    bodyMarkdown: string;
    image: string | null;
    authorImage: string | null;
    tags: string[] | null;
    orderNum: number | null;
    date: Date;
    sourceUrl: string | null;
    readTime: string | null;
    imagePosition: string | null;
    imageObjectPosition: string | null;
    imageFit: string | null;
  };
}) {
  const tags = Array.isArray(post.tags) ? post.tags.join(", ") : "";
  const dateStr = post.date.toISOString().slice(0, 10);

  return (
    <form action={saveBlogPost} className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-bold mono-font">Edit blog: {post.slug}</h1>
      <input type="hidden" name="slug" value={post.slug} />
      <input name="title" defaultValue={post.title} className={adminInputClass} required />
      <textarea name="description" defaultValue={post.description} className={`${adminInputClass} min-h-[80px]`} />
      <input name="author" defaultValue={post.author} className={adminInputClass} />
      <input name="date" type="date" defaultValue={dateStr} className={adminInputClass} />
      <ImageField name="image" label="Cover image" defaultValue={post.image ?? ""} folder="blog" />
      <ImageField name="authorImage" label="Author image" defaultValue={post.authorImage ?? ""} folder="blog" />
      <input name="tags" defaultValue={tags} className={adminInputClass} />
      <input name="sourceUrl" defaultValue={post.sourceUrl ?? ""} className={adminInputClass} placeholder="Source URL" />
      <input name="readTime" defaultValue={post.readTime ?? ""} className={adminInputClass} placeholder="Read time" />
      <input name="orderNum" type="number" defaultValue={post.orderNum ?? 0} className={adminInputClass} />
      <div className="grid sm:grid-cols-3 gap-2">
        <input name="imagePosition" defaultValue={post.imagePosition ?? ""} placeholder="image position" className={adminInputClass} />
        <input name="imageObjectPosition" defaultValue={post.imageObjectPosition ?? ""} placeholder="object position" className={adminInputClass} />
        <input name="imageFit" defaultValue={post.imageFit ?? ""} placeholder="fit cover/contain" className={adminInputClass} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={post.published} />
        Published
      </label>
      <MarkdownField name="bodyMarkdown" defaultValue={post.bodyMarkdown} />
      <AdminFormActions backHref="/admin/blog" />
    </form>
  );
}