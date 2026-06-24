import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { isAdmin } from "@/lib/admin-auth";
import { getBookingInquiries } from "@/lib/content";
import { updateBookingAction } from "../actions";

export const metadata: Metadata = {
  title: "Manage Bookings",
  robots: { index: false, follow: false }
};

const STATUS_OPTIONS = ["new", "confirmed", "completed", "cancelled"];

function formatDate(value: string) {
  try {
    return new Date(value).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  } catch {
    return value;
  }
}

export default async function AdminBookingsPage({
  searchParams
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const { saved, error } = await searchParams;
  const bookings = await getBookingInquiries();

  return (
    <main className="admin-shell">
      <Link href="/admin" className="admin-back-link">
        <ArrowLeft size={16} /> Dashboard
      </Link>
      <h1 className="admin-heading">Bookings</h1>
      <p className="admin-sub">
        {bookings.length} inquir{bookings.length === 1 ? "y" : "ies"}. Update status and add private notes.
      </p>

      {saved && <p className="admin-success">Saved.</p>}
      {error && <p className="admin-error">Could not update the booking. Please try again.</p>}

      {bookings.length === 0 ? (
        <div className="admin-card">
          <p>No booking inquiries yet. New submissions from the website will appear here.</p>
        </div>
      ) : (
        <div className="admin-booking-list">
          {bookings.map((booking) => (
            <article key={booking.id} className={`admin-card admin-booking status-${booking.status}`}>
              <div className="admin-booking-head">
                <div>
                  <strong>{booking.booking_type}</strong>
                  <span className="admin-ref">{booking.booking_reference}</span>
                </div>
                <span className={`admin-status-chip status-${booking.status}`}>{booking.status}</span>
              </div>

              <ul className="admin-booking-meta">
                <li>
                  {booking.first_name}
                  {booking.last_name ? ` ${booking.last_name}` : ""}
                </li>
                <li>Requested date: {formatDate(booking.requested_date)}</li>
                <li>
                  <a href={`tel:${booking.phone}`}>
                    <Phone size={14} /> {booking.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${booking.email}`}>
                    <Mail size={14} /> {booking.email}
                  </a>
                </li>
              </ul>

              {booking.message && <p className="admin-booking-message">{booking.message}</p>}

              <form className="admin-booking-form" action={updateBookingAction}>
                <input type="hidden" name="id" value={booking.id} />
                <label>
                  <span>Status</span>
                  <select name="status" defaultValue={booking.status}>
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Internal notes</span>
                  <textarea name="internal_notes" rows={2} defaultValue={booking.internal_notes ?? ""} />
                </label>
                <button type="submit">Update</button>
              </form>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
