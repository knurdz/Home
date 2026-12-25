import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminItemCard from "@/components/admin/AdminItemCard";
import { ProjectCreatePanel } from "@/components/admin/quick-create";
import { prisma } from "@/lib/prisma";
import { deleteProject } from "@/app/admin/content-actions";

export default async function AdminProjectsListPage() {
  const projects = await prisma.project.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <AdminPageHeader title="Projects" actions={<ProjectCreatePanel />} />
      <div className="grid gap-4">
        {projects.map((p) => (
          <AdminItemCard
            key={p.slug}
            title={p.name}
            meta={`${p.slug}${p.upcoming ? " · upcoming" : ""}`}
            imageSrc={p.banner}
            previewFolder="projects"
            previewFieldName="banner"
            editHref={`/admin/projects/${p.slug}`}
            deleteAction={deleteProject}
            deleteFields={{ slug: p.slug }}
          />
        ))}
      </div>
    </div>
  );
}