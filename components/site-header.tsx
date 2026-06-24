"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/site-data";
import { useLanguage } from "@/components/language-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang, pending } = useLanguage();

  return (
    <header className="site-header" aria-label="Main navigation">
      <Link href="/" className="brand" aria-label="Gurdwara homepage">
        <span className="brand-mark" aria-hidden="true">ੴ</span>
        <span>
          <strong>Gurdwara Charan Kanwal Sahib Patshahi Chhevin</strong>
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
        <div
          className="language-toggle"
          aria-label="Language selector"
          aria-busy={pending}
          data-no-translate
        >
          <button
            type="button"
            className={cn(lang === "en" && "active")}
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={cn("gurmukhi", lang === "pa" && "active")}
            aria-pressed={lang === "pa"}
            onClick={() => setLang("pa")}
          >
            ਪੰਜਾਬੀ
          </button>
        </div>
      </div>
    </header>
  );
}
