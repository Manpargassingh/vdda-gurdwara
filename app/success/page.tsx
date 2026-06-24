import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="status-page">
      <section className="panel">
        <h1>Thank you for your sewa.</h1>
        <p>Your Stripe checkout was completed. A receipt will be sent by Stripe.</p>
        <Link href="/">Return to homepage</Link>
      </section>
    </main>
  );
}
