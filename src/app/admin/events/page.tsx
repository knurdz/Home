import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { EventCreatePanel } from "@/components/admin/quick-create";
import AdminItemCard from "@/components/admin/AdminItemCard";
import { prisma } from "@/lib/prisma";
import { deleteEvent } from "@/app/admin/content-actions";

export default async function AdminEventsListPage() {
  const events = await prisma.event.findMany({ orderBy: { orderNum: "asc" } });

  return (
    <div>
      <AdminPageHeader title="Events" actions={<EventCreatePanel />} />
      <div className="grid gap-4">
        {events.map((e) => (
          <AdminItemCard
            key={e.slug}
            title={e.name}
            meta={`${e.slug} · ${e.status}`}
            imageSrc={e.image}
            previewFolder="events"
            previewFieldName="image"
            editHref={`/admin/events/${e.slug}`}
            deleteAction={deleteEvent}
            deleteFields={{ slug: e.slug }}
          />
        ))}
      </div>
    </div>
  );
}