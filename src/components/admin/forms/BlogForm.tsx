"use client";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import { AdminField, AdminFormActions } from "@/components/admin/AdminForm";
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
  const p = post.slug;

  return (
    <form action={saveBlogPost} className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-bold mono-font">Edit blog: {post.slug}</h1>
      <input type="hidden" name="slug" value={post.slug} />
      <AdminField label="Title" htmlFor={`${p}-title`}>
        <input id={`${p}-title`} name="title" defaultValue={post.title} className={adminInputClass} required />
      </AdminField>
      <AdminField label="Description" htmlFor={`${p}-description`}>
        <textarea
          id={`${p}-description`}
          name="description"
          defaultValue={post.description}
          className={`${adminInputClass} min-h-[80px]`}
        />
      </AdminField>
      <AdminField label="Author" htmlFor={`${p}-author`}>
        <input id={`${p}-author`} name="author" defaultValue={post.author} className={adminInputClass} />
      </AdminField>
      <AdminField label="Date" htmlFor={`${p}-date`}>
        <input id={`${p}-date`} name="date" type="date" defaultValue={dateStr} className={adminInputClass} />
      </AdminField>
      <ImageField name="image" label="Cover image" defaultValue={post.image ?? ""} folder="blog" />
      <ImageField name="authorImage" label="Author image" defaultValue={post.authorImage ?? ""} folder="blog" />
      <AdminField label="Tags" htmlFor={`${p}-tags`}>
        <input id={`${p}-tags`} name="tags" defaultValue={tags} className={adminInputClass} />
      </AdminField>
      <AdminField label="Source URL" htmlFor={`${p}-sourceUrl`}>
        <input
          id={`${p}-sourceUrl`}
          name="sourceUrl"
          defaultValue={post.sourceUrl ?? ""}
          className={adminInputClass}
          placeholder="Source URL"
        />
      </AdminField>
      <AdminField label="Read time" htmlFor={`${p}-readTime`}>
        <input
          id={`${p}-readTime`}
          name="readTime"
          defaultValue={post.readTime ?? ""}
          className={adminInputClass}
          placeholder="Read time"
        />
      </AdminField>
      <AdminField label="Order" htmlFor={`${p}-orderNum`}>
        <input
          id={`${p}-orderNum`}
          name="orderNum"
          type="number"
          defaultValue={post.orderNum ?? 0}
          className={adminInputClass}
        />
      </AdminField>
      <div className="grid sm:grid-cols-3 gap-2">
        <AdminField label="Image position" htmlFor={`${p}-imagePosition`}>
          <input
            id={`${p}-imagePosition`}
            name="imagePosition"
            defaultValue={post.imagePosition ?? ""}
            placeholder="image position"
            className={adminInputClass}
          />
        </AdminField>
        <AdminField label="Object position" htmlFor={`${p}-imageObjectPosition`}>
          <input
            id={`${p}-imageObjectPosition`}
            name="imageObjectPosition"
            defaultValue={post.imageObjectPosition ?? ""}
            placeholder="object position"
            className={adminInputClass}
          />
        </AdminField>
        <AdminField label="Image fit" htmlFor={`${p}-imageFit`}>
          <input
            id={`${p}-imageFit`}
            name="imageFit"
            defaultValue={post.imageFit ?? ""}
            placeholder="fit cover/contain"
            className={adminInputClass}
          />
        </AdminField>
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