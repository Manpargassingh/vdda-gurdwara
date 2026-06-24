import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { loginAction } from "../actions";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false }
};

export default async function AdminLoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  if (await isAdmin()) {
    redirect("/admin");
  }

  return (
    <main className="admin-auth">
      <form className="admin-card admin-login" action={loginAction}>
        <div className="admin-login-icon" aria-hidden="true">
          <Lock size={26} />
        </div>
        <h1>Sevadar Login</h1>
        <p>Enter the admin passcode to manage Hukamnama, schedule, and bookings.</p>

        {!adminConfigured() && (
          <p className="admin-alert">
            Admin is not configured yet. Set <code>ADMIN_PASSWORD</code> in the environment.
          </p>
        )}

        {error && <p className="admin-error">Incorrect passcode. Please try again.</p>}

        <label>
          <span>Passcode</span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            autoFocus
            inputMode="text"
          />
        </label>
        <button type="submit">Sign In</button>
      </form>
    </main>
  );
}
