import Link from "next/link";
import { CheckCircle2, MapPin, TrainFront } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedLinks } from "@/components/related-links";
import { PageCTA } from "@/components/page-cta";
import { visitorGuidelines } from "@/lib/site-data";

export default function ContactPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const mapsUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
    "https://maps.google.com/?q=Gurdwara%20Charan%20Kanwal%20Sahib%20Basti%20Sheikh%20Jalandhar%20City%20Punjab%20India";

  return (
    <main>
      <section className="page-hero">
        <div>
          <h1>Contact & Visit Us</h1>
          <p>
            Directions, visitor guidelines, parking and transit notes, and quick
            inquiry options for first-time visitors and sangat.
          </p>
        </div>
      </section>

      <Breadcrumbs path="/contact" />

      <section className="content-section two-column">
        <article className="panel">
          <div className="section-title">
            <MapPin aria-hidden="true" />
            <h2>Location</h2>
          </div>
          <p>Basti Sheikh, Jalandhar City, Punjab, India</p>
          <div className="map-frame">
            <iframe
              title="Gurdwara Charan Kanwal Sahib map"
              src="https://www.google.com/maps?q=Gurdwara%20Charan%20Kanwal%20Sahib%20Basti%20Sheikh%20Jalandhar%20City%20Punjab%20India&output=embed"
              loading="lazy"
            />
          </div>
          <Link className="directions-button" href={mapsUrl} target="_blank">
            Get Directions
          </Link>
        </article>

        <article className="panel">
          <div className="section-title">
            <CheckCircle2 aria-hidden="true" />
            <h2>Contact Info</h2>
          </div>
          {whatsappNumber ? (
            <a className="text-link" href={`https://wa.me/${whatsappNumber}`}>
              WhatsApp messaging
            </a>
          ) : (
            <p>Committee-approved phone, email, and WhatsApp details can be added here.</p>
          )}
          <Link className="text-link" href="/services-booking">
            Submit booking inquiry
          </Link>
        </article>
      </section>

      <section className="content-section two-column">
        <article className="panel">
          <h2>Visitor Guidelines</h2>
          <ul className="check-list">
            {visitorGuidelines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="panel">
          <div className="section-title">
            <TrainFront aria-hidden="true" />
            <h2>Parking & Transit</h2>
          </div>
          <p>
            Add committee-approved parking notes, nearest transit stops,
            accessibility instructions, and special-event traffic updates here.
          </p>
        </article>
      </section>

      <RelatedLinks path="/contact" />
      <PageCTA
        title="Plan Your Visit & Seva"
        body="Review the daily schedule before you arrive, or book a path, kirtan, or langar sewa in advance."
        primary={{ href: "/daily-schedule", label: "View Schedule" }}
        secondary={{ href: "/services-booking", label: "Book a Service" }}
      />
    </main>
  );
}
