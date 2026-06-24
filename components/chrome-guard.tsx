"use client";

import { usePathname } from "next/navigation";

// Hides the public site header/footer on the admin panel so the sevadar
// dashboard reads as its own focused, mobile-friendly surface.
export function HideOnAdmin({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }
  return <>{children}</>;
}
