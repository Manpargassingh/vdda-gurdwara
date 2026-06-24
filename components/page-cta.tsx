import Link from "next/link";
import { ArrowRight, CalendarDays, HandHeart } from "lucide-react";

// Reusable pre-footer call-to-action band. Appears on every page so the
// two primary conversions (booking + dasvandh) are always one click away.
export function PageCTA({
  title = "Join the Sangat in Seva",
  body = "Book a path or event, or contribute Dasvandh to support langar and the historic asthaan.",
  primary = { href: "/services-booking", label: "Book a Service" },
  secondary = { href: "/donate", label: "Donate" }
}: {
  title?: string;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="content-section">
      <div className="cta-band">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="cta-actions">
          <Link href={primary.href} className="cta-primary">
            <CalendarDays size={18} aria-hidden="true" /> {primary.label}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href={secondary.href} className="cta-secondary">
            <HandHeart size={18} aria-hidden="true" /> {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
