import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, Instagram } from "lucide-react";
import { HukamnamaCard } from "@/components/hukamnama-card";
import {
  CardHoverReveal,
  CardHoverRevealContent,
  CardHoverRevealMain
} from "@/components/ui/card-hover-reveal";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { RelatedLinks } from "@/components/related-links";
import { PageCTA } from "@/components/page-cta";
import { getScheduleTuples } from "@/lib/content";
import { events, quickActions } from "@/lib/site-data";

// Keep the Hukamnama and schedule preview fresh with admin updates.
export const revalidate = 60;

export default async function HomePage() {
  const schedule = await getScheduleTuples();

  return (
    <main>
      <section id="home" className="hero">
        <Image
          src="/images/hero-generated.png"
          alt="Gurdwara Charan Kanwal Sahib architecture"
          fill
          priority
          className="hero-image"
        />
        <div className="hero-scrim" />
        <LiquidGlassCard className="hero-content hero-glass" blurIntensity="lg" shadowIntensity="lg">
          <h1>Welcome to Gurdwara Charan Kanwal Sahib</h1>
          <p>
            A sacred asthaan in Basti Sheikh, Jalandhar City, connected with Sri
            Guru Hargobind Sahib Ji and the devotion of Sheikh Darvesh.
          </p>
          <div className="hero-actions">
            <Link href="/daily-schedule#hukamnama">Today’s Hukamnama</Link>
            <Link href="/history">Read the History</Link>
          </div>
        </LiquidGlassCard>
      </section>

      <section className="quick-actions" aria-label="Quick actions">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <CardHoverReveal key={action.title} className="quick-reveal">
              <Link
                href={action.href}
                className={`quick-card ${index === 1 ? "gold-card" : ""}`}
              >
                <CardHoverRevealMain className="quick-card-bg" hoverScale={1.02}>
                  <Icon size={38} aria-hidden="true" />
                  <span>
                    <strong>{action.title}</strong>
                    <small>{action.body}</small>
                  </span>
                  <ArrowRight size={22} aria-hidden="true" />
                </CardHoverRevealMain>
                <CardHoverRevealContent className="quick-card-reveal">
                  <strong>Open</strong>
                  <span>Continue to {action.title.toLowerCase()}.</span>
                </CardHoverRevealContent>
              </Link>
            </CardHoverReveal>
          );
        })}
      </section>

      <section className="split-section">
        <HukamnamaCard />

        <article className="panel schedule-panel">
          <div className="section-title between">
            <span>
              <Clock3 aria-hidden="true" />
              <h2>Today’s Schedule</h2>
            </span>
            <Link href="/daily-schedule">Full Maryada</Link>
          </div>
          <ol className="timeline">
            {schedule.slice(0, 5).map(([time, punjabi, english]) => (
              <li key={time}>
                <time>{time}</time>
                <span className="dot" />
                <strong className="gurmukhi">{punjabi}</strong>
                <small>{english}</small>
              </li>
            ))}
          </ol>
        </article>
      </section>

      <section className="split-section page-band">
        <article className="panel history-card">
          <div className="section-title">
            <CalendarDays aria-hidden="true" />
            <h2>About the Shrine</h2>
          </div>
          <CardHoverReveal className="history-image">
            <CardHoverRevealMain className="media-bg" hoverScale={1.04} />
            <CardHoverRevealContent>
              <strong>Historic Asthaan</strong>
              <span>Learn the story of Guru Sahib and Sheikh Darvesh.</span>
            </CardHoverRevealContent>
          </CardHoverReveal>
          <p>
            The name Charan Kanwal honors the lotus feet of Guru Sahib. This
            asthaan is remembered for Sri Guru Hargobind Sahib Ji’s visit to
            Basti Sheikh and Sheikh Darvesh’s humility and devotion.
          </p>
          <Link className="text-link" href="/history">
            Read Full History <ArrowRight size={16} />
          </Link>
        </article>

        <article className="panel events-card">
          <div className="section-title between">
            <span>
              <CalendarDays aria-hidden="true" />
              <h2>Upcoming Sangat Updates</h2>
            </span>
            <Link href="/media">Media</Link>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <div className="event-item" key={event.title}>
                <div className="date-box">
                  <strong>{event.day}</strong>
                  <span>{event.month}</span>
                </div>
                <div>
                  <h3>{event.title}</h3>
                  <p>{event.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="instagram-section">
        <div className="section-title between">
          <span>
            <Instagram aria-hidden="true" />
            <h2>Social & Community</h2>
          </span>
          <Link href="https://www.instagram.com/gurdwaracharankanwal" target="_blank">
            View on Instagram <ArrowRight size={16} />
          </Link>
        </div>
        <div className="instagram-grid" aria-label="Instagram feed preview">
          {["Morning darshan", "Kirtan diwan", "Langar sewa", "Sangat", "Nishan Sahib"].map(
            (item) => (
              <CardHoverReveal key={item} className="instagram-tile">
                <CardHoverRevealMain className="media-bg" hoverScale={1.08} />
                <CardHoverRevealContent>
                  <strong>{item}</strong>
                  <span>View recent sangat moments.</span>
                </CardHoverRevealContent>
              </CardHoverReveal>
            )
          )}
        </div>
      </section>

      <RelatedLinks path="/" heading="Explore the Website" />
      <PageCTA />
    </main>
  );
}
