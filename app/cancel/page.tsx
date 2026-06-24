import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="status-page">
      <section className="panel">
        <h1>Donation was not completed.</h1>
        <p>You can return to the donation form whenever you are ready.</p>
        <Link href="/">Return to homepage</Link>
      </section>
    </main>
  );
}
