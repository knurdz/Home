import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProjectForm from "@/components/admin/forms/ProjectForm";

export default async function AdminProjectEditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project) notFound();

  return (
    <ProjectForm
      project={{
        ...project,
        tags: project.tags as string[],
      }}
    />
  );
}