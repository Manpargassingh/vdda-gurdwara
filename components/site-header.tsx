"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Sticky header gains a subtle shadow / compaction once the page scrolls,
  // keeping the menu clean at the top of the page and clearly anchored after.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes (adjust state during
  // render, the recommended pattern over a setState-in-effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn("site-header", scrolled && "scrolled", menuOpen && "menu-open")}
      aria-label="Main navigation"
    >
      <Link href="/" className="brand" aria-label="Gurdwara Charan Kanwal Sahib homepage">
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
            className={cn("nav-link", isActive(item.href) && "active")}
            aria-current={isActive(item.href) ? "page" : undefined}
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
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        className={cn("mobile-nav", menuOpen && "open")}
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn("mobile-nav-link", isActive(item.href) && "active")}
            aria-current={isActive(item.href) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
        <Link href="/donate" className="mobile-donate">
          Donate · Dasvandh
        </Link>
      </nav>
    </header>
  );
}
