import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BookMarked, CalendarClock, ClipboardList, LogOut } from "lucide-react";
import { isAdmin } from "@/lib/admin-auth";
import { getBookingInquiries, getLatestHukamnama } from "@/lib/content";
import { logoutAction } from "./actions";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false }
};

export default async function AdminHomePage() {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const [hukamnama, bookings] = await Promise.all([
    getLatestHukamnama(),
    getBookingInquiries()
  ]);
  const newBookings = bookings.filter((b) => b.status === "new").length;
  const today = new Date().toISOString().slice(0, 10);
  const hukamnamaToday = hukamnama?.hukamnama_date === today;

  return (
    <main className="admin-shell">
      <header className="admin-topbar">
        <div>
          <span className="admin-eyebrow">Sevadar Panel</span>
          <h1>Manage the Asthaan</h1>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="admin-logout">
            <LogOut size={16} /> Sign out
          </button>
        </form>
      </header>

      <div className="admin-grid">
        <Link href="/admin/hukamnama" className="admin-card admin-tile">
          <BookMarked size={28} aria-hidden="true" />
          <strong>Daily Hukamnama</strong>
          <span>Post or update today&apos;s Hukamnama and audio.</span>
          <em className={hukamnamaToday ? "ok" : "warn"}>
            {hukamnamaToday ? "Today's Hukamnama is posted" : "Not posted for today yet"}
          </em>
        </Link>

        <Link href="/admin/schedule" className="admin-card admin-tile">
          <CalendarClock size={28} aria-hidden="true" />
          <strong>Daily Schedule</strong>
          <span>Edit timings and the langar information notice.</span>
          <em className="ok">Tap to manage timings</em>
        </Link>

        <Link href="/admin/bookings" className="admin-card admin-tile">
          <ClipboardList size={28} aria-hidden="true" />
          <strong>Bookings</strong>
          <span>Review and update booking inquiries.</span>
          <em className={newBookings ? "warn" : "ok"}>
            {newBookings ? `${newBookings} new inquir${newBookings === 1 ? "y" : "ies"}` : "No new inquiries"}
          </em>
        </Link>
      </div>

      <Link href="/" className="admin-back">
        View public website →
      </Link>
    </main>
  );
}
