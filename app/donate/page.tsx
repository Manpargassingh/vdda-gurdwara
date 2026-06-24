import { HandHeart, ShieldCheck } from "lucide-react";
import { DonationForm } from "@/components/donation-form";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedLinks } from "@/components/related-links";
import { PageCTA } from "@/components/page-cta";
import { funds } from "@/lib/site-data";

export default function DonatePage() {
  return (
    <main>
      <section className="page-hero">
        <div>
          <h1>Donations</h1>
          <p>
            Dasvandh supports daily langar, historic building maintenance,
            education, youth programs, and community sewa.
          </p>
        </div>
      </section>

      <Breadcrumbs path="/donate" />

      <section className="content-section">
        <article className="donation-section panel">
          <div className="section-title">
            <HandHeart aria-hidden="true" />
            <h2>Choose Where Your Sewa Goes</h2>
          </div>
          <p>
            The Stripe checkout supports secure credit card payments and wallet
            methods such as Apple Pay and Google Pay when enabled in Stripe.
          </p>
          <div className="fund-grid">
            {funds.map(([label, amount, Icon]) => (
              <div className="fund-item" key={label}>
                <Icon size={32} aria-hidden="true" />
                <strong>{amount}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <DonationForm />
        </article>
      </section>

      <section className="content-section two-column">
        <article className="panel story-panel">
          <ShieldCheck aria-hidden="true" />
          <h2>Transparency</h2>
          <p>
            Add annual reports, project updates, and committee-approved fund
            summaries here so donors can see how contributions are used.
          </p>
        </article>
        <article className="panel story-panel">
          <h2>Donation Categories</h2>
          <ul className="check-list">
            <li>General Golak</li>
            <li>Langar Fund</li>
            <li>Building Maintenance</li>
            <li>Educational Programs</li>
            <li>Youth and Community Sewa</li>
          </ul>
        </article>
      </section>

      <RelatedLinks path="/donate" />
      <PageCTA
        title="More Ways to Take Part"
        body="Book a path or kirtan, or learn the sacred history of the asthaan your Dasvandh helps preserve."
        primary={{ href: "/services-booking", label: "Book a Service" }}
        secondary={{ href: "/history", label: "Read the History" }}
      />
    </main>
  );
}
