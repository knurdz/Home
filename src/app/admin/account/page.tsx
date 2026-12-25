import { changePassword } from "@/app/admin/account/actions";

export default function AdminAccountPage() {
  return (
    <div className="space-y-6 max-w-md">
      <h1 className="text-2xl font-bold mono-font">Account</h1>
      <form action={changePassword} className="space-y-3">
        <input
          type="password"
          name="currentPassword"
          required
          placeholder="Current password"
          className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
        />
        <input
          type="password"
          name="newPassword"
          required
          minLength={10}
          placeholder="New password (min 10 chars)"
          className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
        />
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