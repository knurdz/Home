import { AdminField } from "@/components/admin/AdminForm";
import { changePassword } from "@/app/admin/account/actions";

const passwordInputClass =
  "w-full rounded border border-border bg-background px-3 py-2 text-sm";

export default function AdminAccountPage() {
  return (
    <div className="space-y-6 max-w-md">
      <h1 className="text-2xl font-bold mono-font">Account</h1>
      <form action={changePassword} className="space-y-3">
        <AdminField label="Current password" htmlFor="account-current-password">
          <input
            id="account-current-password"
            type="password"
            name="currentPassword"
            required
            placeholder="Current password"
            className={passwordInputClass}
          />
        </AdminField>
        <AdminField label="New password" htmlFor="account-new-password">
          <input
            id="account-new-password"
            type="password"
            name="newPassword"
            required
            minLength={10}
            placeholder="New password (min 10 chars)"
            className={passwordInputClass}
          />
        </AdminField>
        <button
          type="submit"
          className="rounded bg-foreground text-background px-4 py-2 text-sm mono-font"
        >
          Update password
        </button>
      </form>
    </div>
  );
}