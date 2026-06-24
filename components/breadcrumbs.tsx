import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pageBlurbs } from "@/lib/site-data";

// Server component: derives the trail from the canonical page labels so
// breadcrumbs stay consistent with the rest of the internal-link graph.
export function Breadcrumbs({ path }: { path: string }) {
  const current = pageBlurbs[path]?.label ?? path;

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li aria-hidden="true" className="crumb-sep">
          <ChevronRight size={14} />
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
