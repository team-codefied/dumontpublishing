/**
 * Pages built from the supplied page designs. They bring their own header
 * and footer, so the site-wide ones (and the older intro and cursor effects)
 * stay out of their way.
 */
export const DESIGN_PATHS = new Set([
  "/",
  "/self-publishing",
  "/book-writing-services",
  "/book-publishing-services",
  "/book-editing-proofreading-services",
  "/book-cover-design-services",
  "/book-formatting-typesetting-services",
  "/book-printing-services",
  "/book-marketing-services",
  "/audiobook-production-publishing",
  "/book-distribution-services",
]);

export function isDesignPath(pathname: string | null): boolean {
  if (!pathname) return false;
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return DESIGN_PATHS.has(clean);
}
