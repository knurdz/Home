import { prisma } from "@/lib/prisma";
import { withDbFallback } from "@/lib/safe-db";

export interface AchievementGalleryItem {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  date: string;
  category: string;
}

export interface AchievementMatter {
  title: string;
  date: string;
  description: string;
  image?: string;
  category?: string;
  order: number;
  gallery?: AchievementGalleryItem[];
  imagePosition?: "top" | "center" | "bottom";
  imageObjectPosition?: string;
  imageFit?: "cover" | "contain";
  imageWidth?: number;
  imageHeight?: number;
}

export interface Achievement {
  slug: string;
  frontmatter: AchievementMatter;
  content: string;
}

export async function getAchievementBySlug(
  slug: string,
): Promise<Achievement | null> {
  return withDbFallback(async () => {
  const row = await prisma.achievement.findUnique({ where: { slug } });
  if (!row) return null;

  return {
    slug: row.slug,
    frontmatter: {
      title: row.title,
      date: row.date.toISOString().slice(0, 10),
      description: row.description,
      image: row.image ?? undefined,
      category: row.category ?? undefined,
      order: row.orderNum,
      gallery: (row.gallery as AchievementGalleryItem[] | null) ?? undefined,
      imagePosition:
        (row.imagePosition as AchievementMatter["imagePosition"]) ?? undefined,
      imageObjectPosition: row.imageObjectPosition ?? undefined,
      imageFit: (row.imageFit as AchievementMatter["imageFit"]) ?? undefined,
      imageWidth: row.imageWidth ?? undefined,
      imageHeight: row.imageHeight ?? undefined,
    },
    content: row.bodyMarkdown,
  };
  }, null);
}

export async function getAllAchievementSlugs(): Promise<string[]> {
  return withDbFallback(async () => {
    const rows = await prisma.achievement.findMany({ select: { slug: true } });
    return rows.map((row) => row.slug);
  }, []);
}

export async function getAllAchievements(): Promise<Achievement[]> {
  return withDbFallback(async () => {
    const rows = await prisma.achievement.findMany({
      orderBy: { orderNum: "asc" },
    });
    const list: Achievement[] = [];
    for (const row of rows) {
      const item = await getAchievementBySlug(row.slug);
      if (item) list.push(item);
    }
    return list;
  }, []);
}