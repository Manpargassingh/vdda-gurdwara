import { Clock3, Soup } from "lucide-react";
import { HukamnamaCard } from "@/components/hukamnama-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedLinks } from "@/components/related-links";
import { PageCTA } from "@/components/page-cta";
import { maryadaRows, schedule, visitorGuidelines } from "@/lib/site-data";

export default function DailySchedulePage() {
  return (
    <main>
      <section className="page-hero">
        <div>
          <h1>Daily Schedule</h1>
          <p>
            Daily Maryada, Hukamnama, kirtan, Rehras Sahib, Sukhasan, and langar
            information in a clear visitor-friendly format.
          </p>
        </div>
      </section>

      <Breadcrumbs path="/daily-schedule" />

      <section id="hukamnama" className="content-section">
        <HukamnamaCard />
      </section>

      <section className="content-section two-column">
        <article className="panel schedule-panel">
          <div className="section-title">
            <Clock3 aria-hidden="true" />
            <h2>Today’s Timings</h2>
          </div>
          <ol className="timeline">
            {schedule.map(([time, punjabi, english]) => (
              <li key={time}>
                <time>{time}</time>
                <span className="dot" />
                <strong className="gurmukhi">{punjabi}</strong>
                <small>{english}</small>
              </li>
            ))}
          </ol>
        </article>

        <article className="panel">
          <div className="section-title">
            <Soup aria-hidden="true" />
            <h2>Langar Information</h2>
          </div>
          <p>
            Langar is free and open to all. Operating hours and special
            Gurpurab timings should be maintained by the committee from the CMS.
          </p>
          <ul className="check-list">
            {visitorGuidelines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="content-section">
        <div className="panel table-panel">
          <h2>Maryada Table</h2>
          <table>
            <thead>
              <tr>
                <th>Program</th>
                <th>Time</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {maryadaRows.map(([program, time, details]) => (
                <tr key={program}>
                  <td>{program}</td>
                  <td>{time}</td>
                  <td>{details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <RelatedLinks path="/daily-schedule" />
      <PageCTA
        title="Sponsor a Path or Langar Sewa"
        body="Reserve an Akhand Path, Sukhmani Sahib Path, or langar sewa date, or contribute Dasvandh toward daily seva."
      />
    </main>
  );
}
