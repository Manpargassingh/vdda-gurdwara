import { CalendarDays, HeartHandshake, Soup, Users } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedLinks } from "@/components/related-links";
import { PageCTA } from "@/components/page-cta";

const services = [
  {
    title: "Anand Karaj",
    icon: Users,
    body: "Request wedding date availability, facilities, ceremony timing, and committee follow-up."
  },
  {
    title: "Religious Programs",
    icon: CalendarDays,
    body: "Book Akhand Path, Sehaj Path, Sukhmani Sahib Path, Kirtan Darbar, or family ardaas."
  },
  {
    title: "Langar Sewa Booking",
    icon: Soup,
    body: "Sponsor, volunteer, or coordinate langar sewa for a chosen date with the sewadars."
  }
];

export default function ServicesBookingPage() {
  return (
    <main>
      <section className="page-hero">
        <div>
          <h1>Services & Bookings</h1>
          <p>
            A simple digital request process for Anand Karaj, Path Sahib,
            Kirtan, Langar Sewa, and community hall inquiries.
          </p>
        </div>
      </section>

      <Breadcrumbs path="/services-booking" />

      <section className="content-section">
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article id={service.title === "Langar Sewa Booking" ? "langar-sewa" : undefined} className="panel service-card" key={service.title}>
                <Icon aria-hidden="true" />
                <h2>{service.title}</h2>
                <p>{service.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="content-section two-column">
        <article className="panel story-panel">
          <div className="section-title">
            <HeartHandshake aria-hidden="true" />
            <h2>Booking Process</h2>
          </div>
          <ol className="number-list">
            <li>Select the service you need.</li>
            <li>Choose your preferred date and share family/contact details.</li>
            <li>The committee reviews availability and contacts you to confirm.</li>
            <li>Final timing, sewa needs, and guidelines are confirmed directly.</li>
          </ol>
        </article>
        <article className="panel booking-panel">
          <BookingForm />
        </article>
      </section>

      <RelatedLinks path="/services-booking" />
      <PageCTA
        title="Support the Asthaan with Dasvandh"
        body="Your contribution sustains langar, the historic building, and youth and education programs."
        primary={{ href: "/donate", label: "Donate Now" }}
        secondary={{ href: "/contact", label: "Contact Us" }}
      />
    </main>
  );
}
