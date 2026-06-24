"use client";

import { FormEvent, useState } from "react";
import { CalendarDays } from "lucide-react";
import { bookingTypes } from "@/lib/site-data";

export function BookingForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      form.reset();
      setStatus("success");
      return;
    }

    setStatus("error");
  }

  return (
    <form className="booking-form" onSubmit={onSubmit}>
      <div className="section-title">
        <CalendarDays aria-hidden="true" />
        <h2>Book a Path / Sewa</h2>
      </div>
      <p>Inquire for Path, Anand Karaj, Kirtan Diwan, Langar or hall usage.</p>
      <label>
        <span>Your Name</span>
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        <span>Mobile Number</span>
        <input name="phone" type="tel" required autoComplete="tel" />
      </label>
      <label>
        <span>Sewa Type</span>
        <select name="bookingType" required defaultValue="">
          <option value="" disabled>Select sewa type</option>
          {bookingTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Preferred Date</span>
        <input name="requestedDate" type="date" required />
      </label>
      <label>
        <span>Additional Message</span>
        <textarea name="message" rows={4} />
      </label>
      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Submitting..." : "Submit Inquiry"}
      </button>
      {status === "success" && (
        <p className="form-success">Inquiry received. The committee will contact you to confirm.</p>
      )}
      {status === "error" && (
        <p className="form-error">Unable to submit right now. Please try again or contact us directly.</p>
      )}
    </form>
  );
}
