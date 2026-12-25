import { redirect } from "next/navigation";
import { Suspense } from "react";
import LoginForm from "@/app/login/LoginForm";
import { getSession } from "@/lib/auth/session";

export const metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-background">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}