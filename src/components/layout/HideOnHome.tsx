"use client";

import { usePathname } from "next/navigation";

/**
 * The homepage carries its own header and footer, so the site-wide ones
 * step aside on "/" and appear everywhere else.
 */
export function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : <>{children}</>;
}
