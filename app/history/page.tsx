import Link from "next/link";
import { ArrowRight, EyeOff, HandHeart, Landmark, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedLinks } from "@/components/related-links";
import { PageCTA } from "@/components/page-cta";

const values = [
  {
    title: "Naam Japna",
    body: "Remembering Waheguru through Gurbani, kirtan, simran, and daily sangat."
  },
  {
    title: "Kirat Karni",
    body: "Living with honest work, humility, responsibility, and service-minded discipline."
  },
  {
    title: "Vand Chhakna",
    body: "Sharing food, time, resources, and care with the wider community."
  }
];

export default function HistoryPage() {
  return (
    <main>
      <section className="page-hero">
        <div>
          <h1>History & About Us</h1>
          <p>
            The soul of Gurdwara Charan Kanwal Sahib: sacred history, Sikhi
            values, and the sewadars who care for the asthaan.
          </p>
        </div>
      </section>

      <Breadcrumbs path="/history" />

      <section className="content-section two-column">
        <article className="panel story-panel">
          <div className="section-title">
            <Landmark aria-hidden="true" />
            <h2>The Sacred History</h2>
          </div>
          <p>
            Gurdwara Charan Kanwal Sahib is situated in the Basti Sheikh area of
            Jalandhar City. The asthaan is related to Sri Guru Hargobind Sahib
            Ji, who visited this place after accepting the request of Sheikh
            Darvesh.
          </p>
          <p>
            At Bhora Sahib, Guru Sahib held discussion with Sheikh Ji. The
            devotion of Sheikh Darvesh is remembered with great respect: when
            asked by Mughal authorities about seeing Guru Sahib, he had
            blindfolded his eyes so he could truthfully say that he had not seen
            Guru Sahib.
          </p>
          <p>
            The name Charan Kanwal, meaning lotus feet, reflects reverence for
            Guru Sahib’s presence and the blessing of the Guru’s charan at this
            sacred place.
          </p>
        </article>

        <aside className="panel story-aside">
          <EyeOff size={36} aria-hidden="true" />
          <h2>Remembered With Devotion</h2>
          <p>
            The story of Sheikh Darvesh teaches humility, truthfulness, and love
            beyond fear. The website keeps this history central so visitors
            understand why the asthaan matters.
          </p>
        </aside>
      </section>

      <section className="content-section">
        <div className="section-title">
          <HandHeart aria-hidden="true" />
          <h2>Core Values</h2>
        </div>
        <div className="value-grid">
          {values.map((value) => (
            <article className="panel value-card" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section two-column">
        <article className="panel story-panel">
          <div className="section-title">
            <ShieldCheck aria-hidden="true" />
            <h2>Management & Sewadars</h2>
          </div>
          <p>
            The Gurdwara is maintained through the dedication of the local
            sangat, committee members, and sewadars. This section can be updated
            with committee-approved names, responsibilities, annual reports, and
            seva contacts to promote transparency.
          </p>
        </article>
        <article className="panel story-panel">
          <h2>Plan a Visit</h2>
          <p>
            New visitors are welcome. Review the visitor guidelines before
            coming, then use the contact page for directions and practical
            arrival information.
          </p>
          <Link className="text-link" href="/contact">
            Visit Us <ArrowRight size={16} />
          </Link>
        </article>
      </section>

      <RelatedLinks path="/history" />
      <PageCTA />
    </main>
  );
}
