import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { isAdmin } from "@/lib/admin-auth";
import { getHukamnamaForDate, getLatestHukamnama } from "@/lib/content";
import { saveHukamnamaAction } from "../actions";

export const metadata: Metadata = {
  title: "Manage Hukamnama",
  robots: { index: false, follow: false }
};

export default async function AdminHukamnamaPage({
  searchParams
}: {
  searchParams: Promise<{ saved?: string; error?: string; date?: string }>;
}) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const { saved, error, date } = await searchParams;
  const today = new Date().toISOString().slice(0, 10);
  const targetDate = date || today;

  // Load the entry for the chosen date, or pre-fill from the latest entry.
  const entry = (await getHukamnamaForDate(targetDate)) ?? (await getLatestHukamnama());
  const prefillDate = date || entry?.hukamnama_date || today;

  return (
    <main className="admin-shell">
      <Link href="/admin" className="admin-back-link">
        <ArrowLeft size={16} /> Dashboard
      </Link>
      <h1 className="admin-heading">Daily Hukamnama</h1>
      <p className="admin-sub">Post today&apos;s Hukamnama. It appears instantly on the home and Daily Schedule pages.</p>

      {saved && <p className="admin-success">Saved. The website has been updated.</p>}
      {error === "missing" && <p className="admin-error">Date and Gurmukhi text are required.</p>}
      {error === "save" && <p className="admin-error">Could not save. Check the database connection.</p>}

      <form className="admin-card admin-form" action={saveHukamnamaAction}>
        <label>
          <span>Date</span>
          <input type="date" name="hukamnama_date" defaultValue={prefillDate} required />
        </label>
        <label>
          <span>Gurmukhi text</span>
          <textarea
            name="gurmukhi_text"
            rows={4}
            required
            className="gurmukhi"
            defaultValue={entry?.gurmukhi_text ?? ""}
            placeholder="ਗੁਰਮੁਖੀ ..."
          />
        </label>
        <label>
          <span>Punjabi translation (optional)</span>
          <textarea
            name="punjabi_translation"
            rows={3}
            className="gurmukhi"
            defaultValue={entry?.punjabi_translation ?? ""}
          />
        </label>
        <label>
          <span>English translation</span>
          <textarea
            name="english_translation"
            rows={3}
            defaultValue={entry?.english_translation ?? ""}
          />
        </label>
        <label>
          <span>Audio URL (optional)</span>
          <input
            type="url"
            name="audio_url"
            inputMode="url"
            placeholder="https://..."
            defaultValue={entry?.audio_url ?? ""}
          />
        </label>
        <button type="submit">Save Hukamnama</button>
      </form>
    </main>
  );
}
