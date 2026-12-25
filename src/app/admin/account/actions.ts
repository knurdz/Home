"use server";

import bcrypt from "bcrypt";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/admin/guard";

export async function changePassword(formData: FormData) {
  const session = await assertAdmin();
  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");

  if (next.length < 10) {
    throw new Error("New password must be at least 10 characters");
  }

  const user = await prisma.adminUser.findUnique({ where: { id: session.sub } });
  if (!user) throw new Error("Unauthorized");

  const ok = await bcrypt.compare(current, user.passwordHash);
  if (!ok) throw new Error("Current password is incorrect");

  const passwordHash = await bcrypt.hash(next, 12);
  await prisma.adminUser.update({
    where: { id: user.id },
    data: { passwordHash },
  });
  revalidatePath("/admin/account");
}