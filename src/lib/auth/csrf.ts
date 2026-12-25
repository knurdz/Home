import { headers } from "next/headers";

export async function assertSameOriginMutation(): Promise<void> {
  const h = await headers();
  const origin = h.get("origin");
  const host = h.get("host");
  if (!origin || !host) {
    throw new Response("Forbidden", { status: 403 });
  }
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new Response("Forbidden", { status: 403 });
  }
  if (originHost !== host) {
    throw new Response("Forbidden", { status: 403 });
  }
}