"use client";

import { FormEvent, useState } from "react";

const causes = ["General Fund", "Langar Sewa", "Building Maintenance", "Education/Youth Programs"];

export function DonationForm() {
  const [mode, setMode] = useState<"payment" | "subscription">("payment");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const formData = new FormData(event.currentTarget);

    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: formData.get("amount"),
        cause: formData.get("cause"),
        mode
      })
    });

    const data = (await response.json()) as { url?: string };
    if (response.ok && data.url) {
      window.location.href = data.url;
      return;
    }

    setStatus("error");
  }

  return (
    <form className="donation-form" onSubmit={onSubmit}>
      <div className="donation-mode" aria-label="Donation frequency">
        <button
          type="button"
          className={mode === "payment" ? "active" : ""}
          onClick={() => setMode("payment")}
        >
          One-time
        </button>
        <button
          type="button"
          className={mode === "subscription" ? "active" : ""}
          onClick={() => setMode("subscription")}
        >
          Monthly
        </button>
      </div>
      <label>
        <span>Amount</span>
        <input name="amount" type="number" min="1" step="1" defaultValue="51" required />
      </label>
      <label>
        <span>Fund</span>
        <select name="cause" defaultValue="General Fund">
          {causes.map((cause) => (
            <option key={cause}>{cause}</option>
          ))}
        </select>
      </label>
      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Opening Stripe..." : "Donate Now"}
      </button>
      {status === "error" && <p className="form-error">Stripe checkout could not be created.</p>}
    </form>
  );
}
