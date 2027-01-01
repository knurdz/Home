"use client";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import { AdminField, AdminFormActions } from "@/components/admin/AdminForm";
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
  const p = project.slug;

  return (
    <form action={saveProject} className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-bold mono-font">Edit project: {project.slug}</h1>
      <input type="hidden" name="slug" value={project.slug} />
      <AdminField label="Name" htmlFor={`${p}-name`}>
        <input id={`${p}-name`} name="name" defaultValue={project.name} className={adminInputClass} />
      </AdminField>
      <AdminField label="Title" htmlFor={`${p}-title`}>
        <input id={`${p}-title`} name="title" defaultValue={project.title} className={adminInputClass} />
      </AdminField>
      <AdminField label="Description" htmlFor={`${p}-description`}>
        <textarea
          id={`${p}-description`}
          name="description"
          defaultValue={project.description}
          className={`${adminInputClass} min-h-[80px]`}
        />
      </AdminField>
      <ImageField name="banner" label="Banner" defaultValue={project.banner} folder="projects" />
      <ImageField
        name="bannerLight"
        label="Banner (light)"
        defaultValue={project.bannerLight ?? ""}
        folder="projects"
      />
      <AdminField label="License" htmlFor={`${p}-license`}>
        <input
          id={`${p}-license`}
          name="license"
          defaultValue={project.license ?? ""}
          className={adminInputClass}
          placeholder="License"
        />
      </AdminField>
      <div className="flex gap-3 flex-wrap">
        <AdminField label="Branch" htmlFor={`${p}-branch`} className="space-y-1 flex-1 min-w-[8rem]">
          <input id={`${p}-branch`} name="branch" defaultValue={project.branch} className={adminInputClass} />
        </AdminField>
        <AdminField label="Commit" htmlFor={`${p}-commit`} className="space-y-1 flex-1 min-w-[8rem]">
          <input id={`${p}-commit`} name="commit" defaultValue={project.commit} className={adminInputClass} />
        </AdminField>
        <AdminField label="Sort order" htmlFor={`${p}-sortOrder`} className="space-y-1">
          <input
            id={`${p}-sortOrder`}
            name="sortOrder"
            type="number"
            defaultValue={project.sortOrder}
            className="w-28 rounded border border-border bg-background px-3 py-2 text-sm"
          />
        </AdminField>
      </div>
      <AdminField label="Tags" htmlFor={`${p}-tags`}>
        <input
          id={`${p}-tags`}
          name="tags"
          defaultValue={tags}
          className={adminInputClass}
          placeholder="tags, comma-separated"
        />
      </AdminField>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="upcoming" defaultChecked={project.upcoming} />
        Upcoming
      </label>
      <MarkdownField name="bodyMarkdown" defaultValue={project.bodyMarkdown} />
      <AdminFormActions backHref="/admin/projects" />
    </form>
  );
}