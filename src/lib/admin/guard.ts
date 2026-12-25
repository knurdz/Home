import { getSession } from "@/lib/auth/session";

export async function assertAdmin() {
  const session = await getSession();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}