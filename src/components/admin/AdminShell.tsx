"use client";

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import AdminAppSidebar from "@/components/admin/AdminAppSidebar";

export default function AdminShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen>
      <AdminAppSidebar email={email} />
      <SidebarInset className="min-h-svh bg-background">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/90 px-4 backdrop-blur-md supports-backdrop-filter:bg-background/75">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <span className="font-mono text-xs text-muted-foreground truncate">
            Admin
          </span>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 md:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-6xl flex-1">{children}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}