import Link from "next/link";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { navItems } from "@/lib/site-data";

export function SiteFooter() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  return (
    <footer className="footer">
      <div>
        <div className="footer-brand">
          <span className="brand-mark">ੴ</span>
          <h2>Gurdwara Charan Kanwal Sahib Patshahi Chhevin</h2>
        </div>
        <p>
          Basti Sheikh, Jalandhar City, Punjab, India. Related to Sri Guru
          Hargobind Sahib Ji and remembered for the devotion of Sheikh Darvesh.
        </p>
        <LiquidGlassCard className="newsletter-shell" blurIntensity="sm" shadowIntensity="sm">
          <form className="newsletter-form">
            <label htmlFor="newsletter-email">Receive Gurpurab and event updates</label>
            <div>
              <input id="newsletter-email" type="email" placeholder="Email address" />
              <button type="button">Sign Up</button>
            </div>
          </form>
        </LiquidGlassCard>
      </div>
      <div>
        <h3>Quick Links</h3>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <Link href="/donate">Donate</Link>
      </div>
      <div>
        <h3>Contact Summary</h3>
        <p>Basti Sheikh, Jalandhar City, Punjab, India</p>
        {whatsappNumber ? (
          <a href={`https://wa.me/${whatsappNumber}`}>
            <CheckCircle2 size={16} /> WhatsApp inquiry
          </a>
        ) : (
          <p>Official phone, email, and WhatsApp details to be added by the committee.</p>
        )}
        <Link href="/services-booking">
          <CalendarDays size={16} /> Submit booking inquiry
        </Link>
        <div className="legal-links">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
