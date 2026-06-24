import Link from "next/link";
import { Download, Instagram, PlayCircle } from "lucide-react";
import {
  CardHoverReveal,
  CardHoverRevealContent,
  CardHoverRevealMain
} from "@/components/ui/card-hover-reveal";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedLinks } from "@/components/related-links";
import { PageCTA } from "@/components/page-cta";

const albums = ["Gurpurab Celebrations", "Architecture", "Youth Camps", "Nagar Kirtan"];

export default function MediaPage() {
  return (
    <main>
      <section className="page-hero">
        <div>
          <h1>Media & Gallery</h1>
          <p>
            Live broadcasts, photo albums, Instagram updates, and downloadable
            Gurbani resources for the sangat.
          </p>
        </div>
      </section>

      <Breadcrumbs path="/media" />

      <section className="content-section two-column">
        <LiquidGlassCard className="panel live-panel" blurIntensity="sm">
          <div className="section-title">
            <PlayCircle aria-hidden="true" />
            <h2>Live Broadcast</h2>
          </div>
          <div className="video-placeholder">
            <PlayCircle size={54} aria-hidden="true" />
            <p>Embed YouTube or Facebook Live for Sunday Diwans and Gurpurabs.</p>
          </div>
        </LiquidGlassCard>

        <article className="panel">
          <div className="section-title">
            <Instagram aria-hidden="true" />
            <h2>Instagram Updates</h2>
          </div>
          <p>
            Connect the official Instagram account through a Meta-approved feed
            integration so this grid updates automatically.
          </p>
          <Link className="text-link" href="https://www.instagram.com/gurdwaracharankanwal" target="_blank">
            Open Instagram
          </Link>
        </article>
      </section>

      <section className="content-section">
        <h2 className="page-section-heading">Photo Gallery</h2>
        <div className="gallery-grid">
          {albums.map((album) => (
            <CardHoverReveal className="gallery-card" key={album}>
              <CardHoverRevealMain className="media-bg" hoverScale={1.08} />
              <CardHoverRevealContent>
                <strong>{album}</strong>
                <span>Open album</span>
              </CardHoverRevealContent>
            </CardHoverReveal>
          ))}
        </div>
      </section>

      <section className="content-section">
        <article className="panel downloads-panel">
          <div className="section-title">
            <Download aria-hidden="true" />
            <h2>Downloads</h2>
          </div>
          <ul className="check-list">
            <li>Gutka Sahib PDFs can be linked after committee approval.</li>
            <li>Kirtan audio files can be organized by raagi, event, and date.</li>
            <li>Visitor PDFs can explain Gurdwara etiquette for first-timers.</li>
          </ul>
        </article>
      </section>

      <RelatedLinks path="/media" />
      <PageCTA />
    </main>
  );
}
