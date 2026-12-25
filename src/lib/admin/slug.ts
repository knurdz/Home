export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function uniqueSlug(base: string, exists: (slug: string) => Promise<boolean>): Promise<string> {
  return (async () => {
    let slug = slugify(base) || "item";
    if (!(await exists(slug))) return slug;
    for (let i = 2; i < 100; i++) {
      const candidate = `${slug}-${i}`;
      if (!(await exists(candidate))) return candidate;
    }
    return `${slug}-${Date.now()}`;
  })();
}