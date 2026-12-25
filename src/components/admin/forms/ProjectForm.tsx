"use client";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import { AdminFormActions } from "@/components/admin/AdminForm";
import { adminInputClass } from "@/components/admin/admin-styles";
import { saveProject } from "@/app/admin/content-actions";

export default function ProjectForm({
  project,
}: {
  project: {
    slug: string;
    name: string;
    title: string;
    description: string;
    branch: string;
    commit: string;
    tags: string[];
    upcoming: boolean;
    banner: string;
    bannerLight: string | null;
    license: string | null;
    bodyMarkdown: string;
    sortOrder: number;
  };
}) {
  const tags = project.tags.join(", ");

  return (
    <form action={saveProject} className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-bold mono-font">Edit project: {project.slug}</h1>
      <input type="hidden" name="slug" value={project.slug} />
      <input name="name" defaultValue={project.name} className={adminInputClass} />
      <input name="title" defaultValue={project.title} className={adminInputClass} />
      <textarea
        name="description"
        defaultValue={project.description}
        className={`${adminInputClass} min-h-[80px]`}
      />
      <ImageField name="banner" label="Banner" defaultValue={project.banner} folder="projects" />
      <ImageField
        name="bannerLight"
        label="Banner (light)"
        defaultValue={project.bannerLight ?? ""}
        folder="projects"
      />
      <input name="license" defaultValue={project.license ?? ""} className={adminInputClass} placeholder="License" />
      <div className="flex gap-3 flex-wrap">
        <input name="branch" defaultValue={project.branch} className={`${adminInputClass} flex-1`} />
        <input name="commit" defaultValue={project.commit} className={`${adminInputClass} flex-1`} />
        <input name="sortOrder" type="number" defaultValue={project.sortOrder} className="w-28 rounded border border-border bg-background px-3 py-2 text-sm" />
      </div>
      <input name="tags" defaultValue={tags} className={adminInputClass} placeholder="tags, comma-separated" />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="upcoming" defaultChecked={project.upcoming} />
        Upcoming
      </label>
      <MarkdownField name="bodyMarkdown" defaultValue={project.bodyMarkdown} />
      <AdminFormActions backHref="/admin/projects" />
    </form>
  );
}