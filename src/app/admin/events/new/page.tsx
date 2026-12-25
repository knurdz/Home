import { adminInputClass, adminBtnPrimary } from "@/components/admin/admin-styles";
import { createEvent } from "@/app/admin/content-actions";

export default function NewEventPage() {
  return (
    <form action={createEvent} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold mono-font">New event</h1>
      <input name="name" required placeholder="Event name" className={adminInputClass} />
      <input name="slug" placeholder="Slug (optional)" className={adminInputClass} />
      <button type="submit" className={adminBtnPrimary}>
        Create and edit
      </button>
    </form>
  );
}