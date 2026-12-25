import { NextResponse } from "next/server";
import { assertSameOriginMutation } from "@/lib/auth/csrf";
import { requireAdminSession } from "@/lib/auth/require-admin";
import { saveUploadedFile } from "@/lib/uploads";

export async function POST(request: Request) {
  await requireAdminSession();
  await assertSameOriginMutation();

  const form = await request.formData();
  const file = form.get("file");
  const folder = String(form.get("folder") ?? "media");

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json(
      { error: "Only image uploads are allowed" },
      { status: 400 },
    );
  }

  if (file.size > 12 * 1024 * 1024) {
    return NextResponse.json({ error: "File too large (max 12MB)" }, { status: 400 });
  }

  const saved = await saveUploadedFile(file, folder);
  return NextResponse.json({ path: saved.publicPath });
}