"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/admin/guard";
import { revalidatePublicContent } from "@/lib/admin/revalidate";

export async function saveBanner(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id"));
  await prisma.bannerSlide.update({
    where: { id },
    data: {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      image: String(formData.get("image") ?? ""),
      badge: String(formData.get("badge") ?? "community"),
      sortOrder: Number(formData.get("sortOrder") ?? 0),
      objectPosition: String(formData.get("objectPosition") ?? "") || null,
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/banners");
}

export async function createBanner(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? `banner-${Date.now()}`);
  await prisma.bannerSlide.create({
    data: {
      id,
      title: String(formData.get("title") ?? "New slide"),
      description: String(formData.get("description") ?? ""),
      image: String(formData.get("image") ?? "/banner/cover-image.jpg"),
      badge: String(formData.get("badge") ?? "community"),
      sortOrder: Number(formData.get("sortOrder") ?? 99),
      objectPosition: String(formData.get("objectPosition") ?? "") || null,
    },
  });
  revalidatePublicContent();
  redirect(`/admin/banners/${id}`);
}

export async function deleteBanner(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id"));
  await prisma.bannerSlide.delete({ where: { id } });
  revalidatePublicContent();
  redirect("/admin/banners");
}