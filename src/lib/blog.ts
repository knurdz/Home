import { prisma } from "@/lib/prisma";
import { withDbFallback } from "@/lib/safe-db";
import { sortBlogPosts, type BlogSortOption } from "@/lib/blog-sort";

export type { BlogSortOption } from "@/lib/blog-sort";

export interface BlogMatter {
  title: string;
  date: string;
  description: string;
  author: string;
  authorImage?: string;
  order?: number;
  image?: string;
  tags?: string[];
  sourceUrl?: string;
  readTime?: string;
  imagePosition?: "top" | "center" | "bottom";
  imageObjectPosition?: string;
  imageFit?: "cover" | "contain";
  imageWidth?: number;
  imageHeight?: number;
}

export interface BlogPost {
  slug: string;
  frontmatter: BlogMatter;
  content: string;
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  return withDbFallback(async () => {
  const row = await prisma.blogPost.findUnique({ where: { slug } });
  if (!row || !row.published) return null;

  return {
    slug: row.slug,
    frontmatter: {
      title: row.title,
      date: row.date.toISOString().slice(0, 10),
      description: row.description,
      author: row.author,
      authorImage: row.authorImage ?? undefined,
      order: row.orderNum ?? undefined,
      image: row.image ?? undefined,
      tags: (row.tags as string[] | null) ?? undefined,
      sourceUrl: row.sourceUrl ?? undefined,
      readTime: row.readTime ?? undefined,
      imagePosition:
        (row.imagePosition as BlogMatter["imagePosition"]) ?? undefined,
      imageObjectPosition: row.imageObjectPosition ?? undefined,
      imageFit: (row.imageFit as BlogMatter["imageFit"]) ?? undefined,
      imageWidth: row.imageWidth ?? undefined,
      imageHeight: row.imageHeight ?? undefined,
    },
    content: row.bodyMarkdown,
  };
  }, null);
}

export async function getAllBlogSlugs(): Promise<string[]> {
  return withDbFallback(async () => {
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return rows.map((row) => row.slug);
  }, []);
}

export { sortBlogPosts } from "@/lib/blog-sort";

export async function getAllBlogPosts(
  sortBy: BlogSortOption = "newest",
): Promise<BlogPost[]> {
  return withDbFallback(async () => {
    const rows = await prisma.blogPost.findMany({ where: { published: true } });
    const posts: BlogPost[] = [];
    for (const row of rows) {
      const post = await getBlogBySlug(row.slug);
      if (post) posts.push(post);
    }
    return sortBlogPosts(posts, sortBy);
  }, []);
}