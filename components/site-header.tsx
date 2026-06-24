"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header" aria-label="Main navigation">
      <Link href="/" className="brand" aria-label="Gurdwara homepage">
        <span className="brand-mark" aria-hidden="true">ੴ</span>
        <span>
          <strong>Gurdwara Charan Kanwal Sahib</strong>
          <small>Basti Sheikh · Jalandhar City</small>
        </span>
      </Link>

      <nav className="nav-links" aria-label="Primary">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "nav-link",
              (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) &&
                "active"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <Link className="donate-link" href="/donate">
          Donate
        </Link>
        <div className="language-toggle" aria-label="Language selector">
          <button type="button" className="active">
            EN
          </button>
          <button type="button" className="gurmukhi">
            ਪੰਜਾਬੀ
          </button>
        </div>
      </div>
    </header>
  );
}
