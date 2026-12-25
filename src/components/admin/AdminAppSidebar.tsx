"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { adminNavItems, isAdminNavActive } from "@/components/admin/admin-nav";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";

const groupLabels: Record<string, string> = {
  content: "Content",
  site: "Site",
  account: "Account",
};

export default function AdminAppSidebar({ email }: { email: string }) {
  const pathname = usePathname();

  const groups = ["content", "site", "account"] as const;

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex flex-col gap-0.5 px-2 py-1 group-data-[collapsible=icon]:items-center">
          <span className="font-mono text-xs text-emerald-500">knurdz/cms</span>
          <span className="text-xs text-muted-foreground truncate group-data-[collapsible=icon]:hidden">
            {email}
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group}>
            <SidebarGroupLabel>{groupLabels[group]}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminNavItems
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const Icon = item.icon;
                    const active = isAdminNavActive(item.href, pathname);
                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          isActive={active}
                          tooltip={item.label}
                          render={<Link href={item.href} />}
                        >
                          <Icon />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-2">
        <AdminLogoutButton />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}