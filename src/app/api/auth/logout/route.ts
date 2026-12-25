import { NextResponse } from "next/server";
import { COOKIE_NAME } from "@/lib/auth/session";
import { assertSameOriginMutation } from "@/lib/auth/csrf";

export async function POST() {
  await assertSameOriginMutation();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}