import { prisma } from "@/lib/prisma";
import { withDbFallback } from "@/lib/safe-db";
import type { Project } from "@/data/projects";

export interface ProjectMatter {
  title: string;
  banner: string;
  bannerLight?: string;
  description: string;
  tags: string[];
  branch: string;
  commit: string;
  license?: string;
}

export interface ProjectContent {
  frontmatter: ProjectMatter;
  content: string;
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectContent | null> {
  return withDbFallback(async () => {
  const row = await prisma.project.findUnique({ where: { slug } });
  if (!row) return null;

  return {
    frontmatter: {
      title: row.title,
      banner: row.banner,
      bannerLight: row.bannerLight ?? undefined,
      description: row.description,
      tags: row.tags as string[],
      branch: row.branch,
      commit: row.commit,
      license: row.license ?? undefined,
    },
    content: row.bodyMarkdown,
  };
  }, null);
}

export async function getAllProjectSlugs(): Promise<string[]> {
  return withDbFallback(async () => {
    const rows = await prisma.project.findMany({ select: { slug: true } });
    return rows.map((row) => row.slug);
  }, []);
}

export type ProjectListItem = Project & {
  banner?: string;
  bannerLight?: string;
};

export async function getAllProjectsForList(): Promise<ProjectListItem[]> {
  return withDbFallback(async () => {
  const rows = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });
  return rows.map((row) => ({
    name: row.name,
    slug: row.slug,
    branch: row.branch,
    commit: row.commit,
    description: row.description,
    tags: row.tags as string[],
    upcoming: row.upcoming,
    banner: row.banner,
    bannerLight: row.bannerLight ?? undefined,
  }));
  }, []);
}

export async function getFeaturedAndUpcomingProjects(): Promise<{
  featured: ProjectListItem[];
  upcoming: ProjectListItem[];
}> {
  return withDbFallback(async () => {
    const all = await getAllProjectsForList();
    return {
      featured: all.filter((p) => !p.upcoming),
      upcoming: all.filter((p) => p.upcoming),
    };
  }, { featured: [], upcoming: [] });
}