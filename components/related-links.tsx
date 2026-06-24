import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { pageBlurbs, relatedMap } from "@/lib/site-data";

// Renders the "Explore more" cross-link grid for a given page. Together
// with the breadcrumbs and footer links this gives every page several
// inbound and outbound internal links (the multi-backlink structure).
export function RelatedLinks({
  path,
  heading = "Explore More of the Asthaan"
}: {
  path: string;
  heading?: string;
}) {
  const related = relatedMap[path] ?? [];
  if (related.length === 0) return null;

  return (
    <section className="content-section related-section" aria-label="Related pages">
      <div className="section-title">
        <Compass aria-hidden="true" />
        <h2>{heading}</h2>
      </div>
      <div className="related-grid">
        {related.map((href) => {
          const meta = pageBlurbs[href];
          if (!meta) return null;
          return (
            <Link key={href} href={href} className="panel related-card">
              <strong>{meta.label}</strong>
              <span>{meta.blurb}</span>
              <em>
                Visit page <ArrowUpRight size={15} aria-hidden="true" />
              </em>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
