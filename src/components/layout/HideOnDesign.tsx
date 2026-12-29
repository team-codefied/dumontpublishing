"use client";

import { usePathname } from "next/navigation";
import { isDesignPath } from "@/lib/designPaths";

/**
 * The redesigned pages carry their own header and footer, so the site-wide
 * ones step aside on those routes and appear everywhere else.
 */
export function HideOnDesign({ children }: { children: React.ReactNode }) {
  return isDesignPath(usePathname()) ? null : <>{children}</>;
}
