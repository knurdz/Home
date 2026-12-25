import { revalidatePath } from "next/cache";

export function revalidatePublicContent() {
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/projects");
  revalidatePath("/events");
  revalidatePath("/achievements");
  revalidatePath("/blog");
  revalidatePath("/team");
  revalidatePath("/partners");
  revalidatePath("/sitemap.xml");
}