import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default async function AdminDashboardPage() {
  const [projects, events, achievements, blog, gallery, banners] =
    await Promise.all([
      prisma.project.count(),
      prisma.event.count(),
      prisma.achievement.count(),
      prisma.blogPost.count(),
      prisma.galleryItem.count(),
      prisma.bannerSlide.count(),
    ]);

  const cards = [
    { label: "Banners", count: banners, href: "/admin/banners" },
    { label: "Gallery", count: gallery, href: "/admin/gallery" },
    { label: "Projects", count: projects, href: "/admin/projects" },
    { label: "Events", count: events, href: "/admin/events" },
    { label: "Achievements", count: achievements, href: "/admin/achievements" },
    { label: "Blog posts", count: blog, href: "/admin/blog" },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Dashboard"
        description="Manage public site content stored in MariaDB."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="group block">
            <Card className="transition-colors hover:border-emerald-500/40">
              <CardHeader>
                <CardDescription className="mono-font text-emerald-500/80">
                  {card.label}
                </CardDescription>
                <CardTitle className="text-3xl tabular-nums">{card.count}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}