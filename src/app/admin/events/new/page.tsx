import { AdminField } from "@/components/admin/AdminForm";
import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createEvent } from "@/app/admin/content-actions";

export default function NewEventPage() {
  return (
    <form action={createEvent} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New event</h1>
      <AdminField label="Event name" htmlFor="new-event-name">
        <input id="new-event-name" name="name" required placeholder="Event name" className={adminInputClass} />
      </AdminField>
      <AdminField label="Slug (optional)" htmlFor="new-event-slug">
        <input id="new-event-slug" name="slug" placeholder="Slug (optional)" className={adminInputClass} />
      </AdminField>
      <button type="submit" className={adminBtnPrimary}>
        Create and edit
      </button>
    </form>
  );
}