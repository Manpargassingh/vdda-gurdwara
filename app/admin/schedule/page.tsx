import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { isAdmin } from "@/lib/admin-auth";
import { getLangarInfo, getScheduleItems } from "@/lib/content";
import {
  deleteScheduleItemAction,
  saveLangarInfoAction,
  saveScheduleItemAction
} from "../actions";

export const metadata: Metadata = {
  title: "Manage Schedule",
  robots: { index: false, follow: false }
};

export default async function AdminSchedulePage({
  searchParams
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const { saved, error } = await searchParams;
  const [items, langarInfo] = await Promise.all([getScheduleItems(), getLangarInfo()]);
  const nextOrder = items.length ? Math.max(...items.map((i) => i.sort_order)) + 1 : 1;

  return (
    <main className="admin-shell">
      <Link href="/admin" className="admin-back-link">
        <ArrowLeft size={16} /> Dashboard
      </Link>
      <h1 className="admin-heading">Daily Schedule</h1>
      <p className="admin-sub">Edit the daily timings and the langar information notice.</p>

      {saved && <p className="admin-success">Saved. The website has been updated.</p>}
      {error === "missing" && <p className="admin-error">Time and English label are required.</p>}
      {error === "save" && <p className="admin-error">Could not save. Check the database connection.</p>}

      <section className="admin-section">
        <h2>Timings</h2>
        <div className="admin-schedule-list">
          {items.map((item) => (
            <form key={item.id} className="admin-card admin-row-form" action={saveScheduleItemAction}>
              <input type="hidden" name="id" value={item.id} />
              <div className="admin-row-grid">
                <label className="narrow">
                  <span>Order</span>
                  <input type="number" name="sort_order" defaultValue={item.sort_order} min={0} />
                </label>
                <label className="narrow">
                  <span>Time</span>
                  <input name="time_label" defaultValue={item.time_label} required />
                </label>
                <label>
                  <span>Gurmukhi / Punjabi</span>
                  <input name="punjabi" className="gurmukhi" defaultValue={item.punjabi} />
                </label>
                <label>
                  <span>English</span>
                  <input name="english" defaultValue={item.english} required />
                </label>
                <label className="admin-checkbox">
                  <input type="checkbox" name="is_active" defaultChecked={item.is_active} />
                  <span>Show on site</span>
                </label>
              </div>
              <div className="admin-row-actions">
                <button type="submit">Save</button>
              </div>
            </form>
          ))}
        </div>

        <details className="admin-card admin-add">
          <summary>
            <Plus size={16} /> Add a new timing
          </summary>
          <form className="admin-row-form" action={saveScheduleItemAction}>
            <div className="admin-row-grid">
              <label className="narrow">
                <span>Order</span>
                <input type="number" name="sort_order" defaultValue={nextOrder} min={0} />
              </label>
              <label className="narrow">
                <span>Time</span>
                <input name="time_label" placeholder="06:00 AM" required />
              </label>
              <label>
                <span>Gurmukhi / Punjabi</span>
                <input name="punjabi" className="gurmukhi" placeholder="ਕੀਰਤਨ" />
              </label>
              <label>
                <span>English</span>
                <input name="english" placeholder="Kirtan Diwan" required />
              </label>
              <label className="admin-checkbox">
                <input type="checkbox" name="is_active" defaultChecked />
                <span>Show on site</span>
              </label>
            </div>
            <div className="admin-row-actions">
              <button type="submit">Add Timing</button>
            </div>
          </form>
        </details>

        {items.length > 0 && (
          <div className="admin-delete-list">
            <h3>Remove a timing</h3>
            <div className="admin-delete-row-wrap">
              {items.map((item) => (
                <form key={item.id} action={deleteScheduleItemAction} className="admin-delete-row">
                  <input type="hidden" name="id" value={item.id} />
                  <span>
                    <strong>{item.time_label}</strong> — {item.english}
                  </span>
                  <button type="submit" className="admin-danger" aria-label={`Delete ${item.english}`}>
                    <Trash2 size={15} /> Delete
                  </button>
                </form>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="admin-section">
        <h2>Langar Information</h2>
        <form className="admin-card admin-form" action={saveLangarInfoAction}>
          <label>
            <span>Notice shown on the Daily Schedule page</span>
            <textarea name="langar_info" rows={4} defaultValue={langarInfo} />
          </label>
          <button type="submit">Save Langar Notice</button>
        </form>
      </section>
    </main>
  );
}
