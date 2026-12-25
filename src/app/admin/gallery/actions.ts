"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/admin/guard";
import { revalidatePublicContent } from "@/lib/admin/revalidate";

function parseTags(raw: string): string[] {
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export async function saveGalleryItem(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id"));
  await prisma.galleryItem.update({
    where: { id },
    data: {
      section: String(formData.get("section") ?? "events"),
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      src: String(formData.get("src") ?? ""),
      alt: String(formData.get("alt") ?? ""),
      date: new Date(String(formData.get("date"))),
      category: String(formData.get("category") ?? ""),
      tags: parseTags(String(formData.get("tags") ?? "")),
      sortOrder: Number(formData.get("sortOrder") ?? 0),
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/gallery");
}

export async function createGalleryItem(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? `gallery-${Date.now()}`);
  await prisma.galleryItem.create({
    data: {
      id,
      section: String(formData.get("section") ?? "events"),
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      src: String(formData.get("src") ?? ""),
      alt: String(formData.get("alt") ?? ""),
      date: new Date(String(formData.get("date") ?? new Date().toISOString().slice(0, 10))),
      category: String(formData.get("category") ?? ""),
      tags: parseTags(String(formData.get("tags") ?? "")),
      sortOrder: Number(formData.get("sortOrder") ?? 0),
    },
  });
  revalidatePublicContent();
  redirect(`/admin/gallery/${id}`);
}

export async function deleteGalleryItem(formData: FormData) {
  await assertAdmin();
  await prisma.galleryItem.delete({ where: { id: String(formData.get("id")) } });
  revalidatePublicContent();
  redirect("/admin/gallery");
}