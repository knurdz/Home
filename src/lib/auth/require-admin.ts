import { getSession } from "@/lib/auth/session";

export async function requireAdminSession() {
  const session = await getSession();
  if (!session) {
    throw new Response("Unauthorized", { status: 401 });
  }
  return session;
}