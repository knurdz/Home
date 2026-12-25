import type { LucideIcon } from "lucide-react";
import {
  Award,
  FileText,
  Calendar,
  FolderKanban,
  ImageIcon,
  Images,
  LayoutDashboard,
  Settings,
  Users,
  Handshake,
  UserCircle,
  Upload,
} from "lucide-react";

export type AdminNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  group: "content" | "site" | "account";
};

export const adminNavItems: AdminNavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, group: "content" },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon, group: "content" },
  { href: "/admin/gallery", label: "Gallery", icon: Images, group: "content" },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban, group: "content" },
  { href: "/admin/events", label: "Events", icon: Calendar, group: "content" },
  { href: "/admin/achievements", label: "Achievements", icon: Award, group: "content" },
  { href: "/admin/blog", label: "Blog", icon: FileText, group: "content" },
  { href: "/admin/team", label: "Team", icon: Users, group: "site" },
  { href: "/admin/partners", label: "Partners", icon: Handshake, group: "site" },
  { href: "/admin/settings", label: "Site copy", icon: Settings, group: "site" },
  { href: "/admin/media", label: "Media", icon: Upload, group: "site" },
  { href: "/admin/account", label: "Account", icon: UserCircle, group: "account" },
];

export function isAdminNavActive(href: string, pathname: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}